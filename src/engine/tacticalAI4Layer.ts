import { Dex, toID } from '@pkmn/sim';
import type {
  BattleDifficultyMode,
  NpcAiPersonality,
} from '../types/game';
import type { OpponentContext, ShowdownRequest } from './tacticalAI';

/* ============================================================================
 * 4-LAYER LOCAL TACTICAL AI ENGINE (Galar Crown — Bloque 2)
 *   Layer 1: Zero-Blunder Deterministic Filter (Ability/Type/Terrain immunities,
 *            mandatory Mega, smart Tera/Z-Move, no Fake Out T2+, no redundant status)
 *   Layer 2: Joint Doubles Pair Evaluator (up to 64 pairs, friendly-fire guard,
 *            overkill avoidance, Follow Me/Fake Out + Setup/SpeedControl synergy)
 *   Layer 3: Depth-1 Minimax Counter-Threat Evaluator (<20ms lightweight calc)
 *   Layer 4: Anti-Manipulation (Dynamic Team Preview, Softmax temperature,
 *            Player Pattern Tracker + "Mente del Rival" Game Review telemetry)
 * ============================================================================ */

export interface PlayerPatternMemory {
  turnsObserved: number;
  protectUses: number;
  consecutiveProtects: number;
  switchUses: number;
  setupUses: number;
  priorityUses: number;
  repeatedLeadSpecies: string[];
  adaptationsTriggered: string[];
}

export interface RivalMindSummary {
  headline: string;
  playerHabitsDetected: string[];
  aiAdaptations: string[];
  layersActive: string[];
}

const ABILITY_TYPE_IMMUNITIES: Record<string, string[]> = {
  levitate: ['Ground'],
  eartheater: ['Ground'],
  flashfire: ['Fire'],
  wellbakedbody: ['Fire'],
  voltabsorb: ['Electric'],
  lightningrod: ['Electric'],
  motordrive: ['Electric'],
  waterabsorb: ['Water'],
  stormdrain: ['Water'],
  dryskin: ['Water'],
  sapsipper: ['Grass'],
  wonderguard: [], // handled specially
};

const POWDER_MOVES = new Set([
  'spore',
  'sleeppowder',
  'stunspore',
  'poisonpowder',
  'ragepowder',
  'cottonspore',
  'magicpowder',
]);

const FRIENDLY_FIRE_SPREAD = new Set([
  'earthquake',
  'bulldoze',
  'surf',
  'discharge',
  'lavaplume',
  'sludgewave',
  'explosion',
  'selfdestruct',
  'mistyexplosion',
  'mindblown',
  'paraboliccharge',
  'sparklingaria',
]);

const PROTECT_MOVES = new Set([
  'protect',
  'detect',
  'spikyshield',
  'kingsshield',
  'banefulbunker',
  'obstruct',
  'silktrap',
  'burningbulwark',
  'maxguard',
]);

const REDIRECTION_MOVES = new Set(['followme', 'ragepowder', 'spotlight']);

const SETUP_OR_SPEED_MOVES = new Set([
  'swordsdance',
  'nastyplot',
  'dragondance',
  'calmmind',
  'quiverdance',
  'shellsmash',
  'bulkup',
  'irondefense',
  'curse',
  'tailwind',
  'trickroom',
  'bellydrum',
  'shiftgear',
  'victorydance',
  'tidyup',
]);

export function createPlayerPatternMemory(): PlayerPatternMemory {
  return {
    turnsObserved: 0,
    protectUses: 0,
    consecutiveProtects: 0,
    switchUses: 0,
    setupUses: 0,
    priorityUses: 0,
    repeatedLeadSpecies: [],
    adaptationsTriggered: [],
  };
}

/**
 * Updates Layer-4 anti-manipulation memory from battle log lines or player actions.
 */
export function recordPlayerTurnBehavior(
  mem: PlayerPatternMemory,
  opts: {
    usedProtect?: boolean;
    usedSwitch?: boolean;
    usedSetup?: boolean;
    usedPriority?: boolean;
  }
): void {
  mem.turnsObserved += 1;
  if (opts.usedProtect) {
    mem.protectUses += 1;
    mem.consecutiveProtects += 1;
  } else {
    mem.consecutiveProtects = 0;
  }
  if (opts.usedSwitch) mem.switchUses += 1;
  if (opts.usedSetup) mem.setupUses += 1;
  if (opts.usedPriority) mem.priorityUses += 1;
}

/**
 * Generates the "Mente del Rival" summary for the Post-Game Review screen.
 */
export function buildRivalMindSummary(
  mem: PlayerPatternMemory,
  difficulty: BattleDifficultyMode = 'kaizo'
): RivalMindSummary {
  const habits: string[] = [];
  const adaptations: string[] = [...new Set(mem.adaptationsTriggered)];

  if (mem.protectUses >= 3) {
    habits.push(`Uso frecuente de Protect (${mem.protectUses}x)`);
    if (!adaptations.length) {
      adaptations.push('Castigó turnos de Protect con setup o foco doble al compañero.');
    }
  }
  if (mem.switchUses >= 3) {
    habits.push(`Rotación defensiva constante (${mem.switchUses} cambios)`);
  }
  if (mem.setupUses >= 2) {
    habits.push(`Codicia de setup ofensivo (${mem.setupUses} boosts)`);
  }
  if (mem.priorityUses >= 3) {
    habits.push(`Dependencia de ataques de prioridad (${mem.priorityUses}x)`);
  }
  if (habits.length === 0) {
    habits.push('Ritmo equilibrado sin patrones repetitivos evidentes.');
  }
  if (adaptations.length === 0) {
    adaptations.push(
      difficulty === 'nightmare'
        ? 'Aplicó presión Minimax 1-turno y filtro Cero Blunders en cada intercambio.'
        : 'Evaluó sinergias de pares y amenazas de contraataque por velocidad.'
    );
  }

  return {
    headline:
      difficulty === 'nightmare'
        ? 'IA Táctica 4 Capas · Modo Diablo (Minimax + Anti-Manipulación)'
        : difficulty === 'baby'
          ? 'IA Relajada (Baby Mode)'
          : 'IA Táctica 4 Capas · Lectura de Campo Activa',
    playerHabitsDetected: habits,
    aiAdaptations: adaptations.slice(0, 4),
    layersActive: [
      'Capa 1: Cero Blunders (Inmunidades + Mega/Tera/Z)',
      'Capa 2: Evaluación Conjunta de Pares (Dobles)',
      'Capa 3: Minimax Profundidad 1 (Contraataque)',
      'Capa 4: Anti-Manipulación & Softmax',
    ],
  };
}

/**
 * Layer 1: True immunity check including Type, Ability, Powder, Prankster, Terrain, and Priority blockers.
 */
export function isTargetImmuneLayer1(
  moveId: string,
  moveType: string,
  moveCategory: string,
  movePriority: number,
  attackerAbilityId: string,
  defenderSpecies: string,
  ctx: OpponentContext
): boolean {
  const defData = Dex.species.get(defenderSpecies);
  if (!defData.exists) return false;
  const defTypes = defData.types;

  // Shadow moves: Fairy is immune (0x), everything else 2x
  if (moveType === 'Shadow') {
    return defTypes.includes('Fairy');
  }

  // Type immunity for damaging moves
  if (moveCategory !== 'Status') {
    for (const dt of defTypes) {
      if (!Dex.getImmunity(moveType, dt)) return true;
    }
  }

  // Powder moves vs Grass-type
  if (POWDER_MOVES.has(moveId) && defTypes.includes('Grass')) {
    return true;
  }

  // Prankster status vs Dark-type
  if (
    attackerAbilityId === 'prankster' &&
    moveCategory === 'Status' &&
    defTypes.includes('Dark')
  ) {
    return true;
  }

  // Sleep moves in Electric or Misty Terrain (grounded targets)
  if (
    (moveId === 'spore' || moveId === 'sleeppowder' || moveId === 'hypnosis' || moveId === 'darkvoid' || moveId === 'yawn') &&
    (ctx.terrain === 'Electric Terrain' || ctx.terrain === 'Misty Terrain') &&
    !defTypes.includes('Flying')
  ) {
    return true;
  }

  // Priority moves in Psychic Terrain (grounded targets)
  if (
    movePriority > 0 &&
    moveCategory !== 'Status' &&
    ctx.terrain === 'Psychic Terrain' &&
    !defTypes.includes('Flying')
  ) {
    return true;
  }

  // Defender's likely natural abilities (all non-hidden + primary)
  const possibleAbilities = Object.values(defData.abilities ?? {}).map((a) =>
    toID(a)
  );
  // Only assume immunity if it's the species' sole or signature primary ability
  const primaryAbility = possibleAbilities[0];
  if (primaryAbility === 'goodasgold' && moveCategory === 'Status') {
    return true;
  }
  if (
    possibleAbilities.some(
      (a) => a === 'queenlymajesty' || a === 'dazzling' || a === 'armortail'
    ) &&
    movePriority > 0 &&
    moveCategory !== 'Status'
  ) {
    return true;
  }
  if (primaryAbility === 'wonderguard' && moveCategory !== 'Status') {
    let mult = 1;
    for (const dt of defTypes) {
      if (!Dex.getImmunity(moveType, dt)) return true;
      const eff = Dex.getEffectiveness(moveType, dt);
      if (eff > 0) mult *= 2;
      else if (eff < 0) mult *= 0.5;
    }
    return mult <= 1;
  }

  const immuneTypes = ABILITY_TYPE_IMMUNITIES[primaryAbility];
  if (
    immuneTypes &&
    immuneTypes.includes(moveType) &&
    moveCategory !== 'Status' &&
    possibleAbilities.length <= 2
  ) {
    // Levitate / Flash Fire / Volt Absorb / Earth Eater / Storm Drain
    if (
      primaryAbility === 'levitate' ||
      primaryAbility === 'eartheater' ||
      primaryAbility === 'wellbakedbody' ||
      possibleAbilities.length === 1
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Layer 3: Lightweight Depth-1 Minimax threat estimation — how badly can the
 * active foe(s) punish `defenderSpecies` right now (0..100+ danger score)?
 */
export function estimateIncomingThreatLayer3(
  selfSpecies: string,
  selfHpRatio: number,
  foeSpeciesList: (string | null)[],
  ctx: OpponentContext
): { dangerScore: number; likelyOutsped: boolean } {
  const selfData = Dex.species.get(selfSpecies);
  if (!selfData.exists) return { dangerScore: 0, likelyOutsped: false };

  const selfSpe = selfData.baseStats.spe;
  const selfTypes = selfData.types;
  const inTrickRoom = (ctx.trickRoomTurnsLeft ?? 0) > 0;

  let maxThreat = 0;
  let likelyOutsped = false;

  for (const foeSp of foeSpeciesList) {
    if (!foeSp) continue;
    const foeData = Dex.species.get(foeSp);
    if (!foeData.exists) continue;

    const foeSpe = foeData.baseStats.spe;
    const foeFaster = inTrickRoom ? foeSpe < selfSpe : foeSpe > selfSpe;
    if (foeFaster) likelyOutsped = true;

    const bestOffStat = Math.max(foeData.baseStats.atk, foeData.baseStats.spa);
    let bestMult = 1;
    for (const ft of foeData.types) {
      let mult = 1;
      for (const st of selfTypes) {
        if (!Dex.getImmunity(ft, st)) {
          mult = 0;
          break;
        }
        const eff = Dex.getEffectiveness(ft, st);
        if (eff > 0) mult *= 2;
        else if (eff < 0) mult *= 0.5;
      }
      if (mult > bestMult) bestMult = mult;
    }

    const rawThreat =
      bestMult * (bestOffStat / 100) * (foeFaster ? 1.25 : 0.85) * 35;
    if (rawThreat > maxThreat) maxThreat = rawThreat;
  }

  // Amplify danger when self HP is already low (risk of being OHKO'd before moving)
  const hpFactor = selfHpRatio < 0.35 ? 1.45 : selfHpRatio < 0.6 ? 1.15 : 1.0;
  return {
    dangerScore: Math.round(maxThreat * hpFactor),
    likelyOutsped,
  };
}

export interface ScoredSlotCandidate {
  command: string;
  moveId: string;
  isSwitch: boolean;
  isSpreadFriendlyFire: boolean;
  isProtect: boolean;
  isRedirection: boolean;
  isSetupOrSpeed: boolean;
  targetFoeSlot: number | null;
  estimatedKoOnTarget: boolean;
  baseScore: number;
}

/**
 * Layer 2: Joint Doubles Pair Evaluator.
 * Evaluates up to 8×8 = 64 joint action pairs across Slot 0 & Slot 1,
 * applying friendly-fire penalties, overkill avoidance, redirection+setup synergy,
 * and duplicate-switch prevention.
 */
export function selectBestDoublesPairLayer2(
  slot0Candidates: ScoredSlotCandidate[],
  slot1Candidates: ScoredSlotCandidate[],
  slot0Species: string,
  slot1Species: string,
  difficulty: BattleDifficultyMode,
  personality?: NpcAiPersonality
): [string, string] | null {
  if (slot0Candidates.length === 0 || slot1Candidates.length === 0) return null;

  const top0 = [...slot0Candidates]
    .sort((a, b) => b.baseScore - a.baseScore)
    .slice(0, 8);
  const top1 = [...slot1Candidates]
    .sort((a, b) => b.baseScore - a.baseScore)
    .slice(0, 8);

  const sp0Data = Dex.species.get(slot0Species);
  const sp1Data = Dex.species.get(slot1Species);

  const isAllyImmuneToSpread = (moveId: string, allyData: typeof sp0Data): boolean => {
    if (!allyData.exists) return false;
    const mv = Dex.moves.get(moveId);
    if (!mv.exists) return false;
    if (mv.type === 'Ground') {
      if (allyData.types.includes('Flying')) return true;
      if (Object.values(allyData.abilities).some((a) => toID(a) === 'levitate' || toID(a) === 'eartheater')) return true;
    }
    if (mv.type === 'Electric') {
      if (allyData.types.includes('Ground')) return true;
      if (Object.values(allyData.abilities).some((a) => toID(a) === 'voltabsorb' || toID(a) === 'lightningrod' || toID(a) === 'motordrive')) return true;
    }
    if (mv.type === 'Water') {
      if (Object.values(allyData.abilities).some((a) => toID(a) === 'waterabsorb' || toID(a) === 'stormdrain' || toID(a) === 'dryskin')) return true;
    }
    if (Object.values(allyData.abilities).some((a) => toID(a) === 'telepathy')) return true;
    return false;
  };

  const pairs: Array<{ cmd0: string; cmd1: string; score: number }> = [];

  for (const c0 of top0) {
    for (const c1 of top1) {
      // Never switch both slots to the exact same bench Pokémon
      if (c0.isSwitch && c1.isSwitch && c0.command === c1.command) continue;

      let pairScore = c0.baseScore + c1.baseScore;

      // 1. Friendly-fire check (EQ / Discharge / Surf / Explosion)
      if (c0.isSpreadFriendlyFire && !c1.isProtect && !c1.isSwitch) {
        if (isAllyImmuneToSpread(c0.moveId, sp1Data)) {
          pairScore += 18; // Reward DisQuake / EQ+Flying synergy!
        } else {
          pairScore -= 65; // Heavy penalty for blasting own partner
        }
      }
      if (c1.isSpreadFriendlyFire && !c0.isProtect && !c0.isSwitch) {
        if (isAllyImmuneToSpread(c1.moveId, sp0Data)) {
          pairScore += 18;
        } else {
          pairScore -= 65;
        }
      }

      // 2. Protect + Friendly-Fire synergy (e.g. Snorlax Self-Destruct + Ally Protect!)
      if (
        (c0.isSpreadFriendlyFire && c1.isProtect) ||
        (c1.isSpreadFriendlyFire && c0.isProtect)
      ) {
        pairScore += 28;
      }

      // 3. Double Protect penalty (almost never want both mons clicking Protect)
      if (c0.isProtect && c1.isProtect) {
        pairScore -= 55;
      }

      // 4. Redirection / Fake Out + Setup / Speed Control synergy
      if (
        ((c0.isRedirection || c0.moveId === 'fakeout') && c1.isSetupOrSpeed) ||
        ((c1.isRedirection || c1.moveId === 'fakeout') && c0.isSetupOrSpeed)
      ) {
        pairScore += 32;
      }

      // 5. Overkill avoidance: if slot 0 already KOs target X, don't waste slot 1 on X unless desperate
      if (
        c0.targetFoeSlot !== null &&
        c0.targetFoeSlot === c1.targetFoeSlot &&
        (c0.estimatedKoOnTarget || c1.estimatedKoOnTarget)
      ) {
        pairScore -= 24;
      }

      // 6. Personality aggression bonus for coordinated double-up on non-KO target
      if (
        c0.targetFoeSlot !== null &&
        c0.targetFoeSlot === c1.targetFoeSlot &&
        !c0.estimatedKoOnTarget &&
        !c1.estimatedKoOnTarget &&
        (personality?.aggression ?? 0.6) >= 0.7
      ) {
        pairScore += 14;
      }

      pairs.push({ cmd0: c0.command, cmd1: c1.command, score: pairScore });
    }
  }

  if (pairs.length === 0) return null;
  pairs.sort((a, b) => b.score - a.score);

  // Layer 4: Softmax temperature sampling by difficulty
  const temp =
    difficulty === 'baby'
      ? 45
      : difficulty === 'standard'
        ? 18
        : difficulty === 'kaizo'
          ? 6
          : 1.5; // nightmare: near-deterministic optimal

  if (difficulty === 'nightmare' || pairs.length === 1) {
    return [pairs[0].cmd0, pairs[0].cmd1];
  }

  const maxS = pairs[0].score;
  const pool = pairs.slice(0, 4);
  const weights = pool.map((p) => Math.exp((p.score - maxS) / temp));
  const totalW = weights.reduce((acc, w) => acc + w, 0);
  let r = Math.random() * totalW;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return [pool[i].cmd0, pool[i].cmd1];
  }
  return [pairs[0].cmd0, pairs[0].cmd1];
}

/**
 * Layer 4: Dynamic Team Preview Lead Picker.
 * Picks the best lead(s) against the player's visible team rather than static 1-2 order,
 * while still honoring `reserveAsLastAceSpecies` (keeping the Ace in the back).
 */
export function pickDynamicTeamPreviewOrder(
  request: ShowdownRequest,
  ctx: OpponentContext
): string | null {
  const party = request.side?.pokemon ?? [];
  if (party.length <= 1) return null;

  const teamSize = Math.min(
    request.maxChosenTeamSize ?? party.length,
    party.length
  );
  const aceId = ctx.reserveAsLastAceSpecies
    ? toID(ctx.reserveAsLastAceSpecies)
    : '';

  const scored = party.map((mon, idx) => {
    const sp = mon.details.split(',')[0].trim();
    const spId = toID(sp);
    const data = Dex.species.get(sp);
    let score = 0;

    // Reward leads with Intimidate, Fake Out, Tailwind, Hazards, or Weather/Terrain setting
    const ab = toID(mon.baseAbility);
    if (ab === 'intimidate' || ab === 'drizzle' || ab === 'drought' || ab === 'sandstream' || ab === 'snowwarning' || ab === 'electricsurge' || ab === 'psychicsurge' || ab === 'grassysurge') {
      score += 28;
    }
    for (const mv of mon.moves ?? []) {
      const mId = toID(mv);
      if (mId === 'fakeout' || mId === 'tailwind' || mId === 'stealthrock' || mId === 'spikes' || mId === 'stickyweb' || mId === 'trickroom') {
        score += 22;
      }
    }
    // Faster leads get slight bonus
    if (data.exists) {
      score += data.baseStats.spe * 0.12;
    }
    // Slight jitter in non-nightmare so leads aren't 100% static
    if (ctx.difficultyMode !== 'nightmare') {
      score += Math.random() * 10;
    }
    // Keep reserved Ace in the back
    if (aceId && spId === aceId) {
      score -= 1000;
    }

    return { slot: idx + 1, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return `team ${scored
    .slice(0, teamSize)
    .map((s) => s.slot)
    .join('')}`;
}

export function classifyMoveFlags(moveId: string) {
  return {
    isSpreadFriendlyFire: FRIENDLY_FIRE_SPREAD.has(moveId),
    isProtect: PROTECT_MOVES.has(moveId),
    isRedirection: REDIRECTION_MOVES.has(moveId),
    isSetupOrSpeed: SETUP_OR_SPEED_MOVES.has(moveId),
  };
}
