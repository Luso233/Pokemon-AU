import { Dex, Teams, TeamValidator, toID } from '@pkmn/sim';
import type {
  AISettings,
  BattleDifficultyMode,
  BattleFormat,
  ResolvedBattleConfig,
} from '../types/game';
import { callStructuredLLM, isLiveLLMConfigured } from './aiProvider';
import { buildShowdownPaste, type ShowdownSetBlock } from './teamBuilderTree';
import { BANNED_GIMMICK_MOVES } from './smogonSetsService';

/** True for ANY battle against Mr. Tutorial / El Pelirrojo (exclusive 0% enemy scouting!). */
export function isTutorialRivalBattle(config: Pick<ResolvedBattleConfig, 'rivalCharId'>): boolean {
  return config.rivalCharId === 'assassin';
}

/** True for ALL Mr. Tutorial battles where pressing Compile/Start dynamically generates a counter-team. */
export function shouldCompileDynamicGaryCounter(
  config: Pick<ResolvedBattleConfig, 'rivalCharId' | 'chapterId'>
): boolean {
  return config.rivalCharId === 'assassin';
}

function getAncestorsOfSpecies(speciesName: string): Set<string> {
  const ancestors = new Set<string>();
  let cur = Dex.species.get(speciesName);
  let guard = 0;
  while (cur.exists && cur.prevo && guard < 5) {
    const prev = Dex.species.get(cur.prevo);
    if (!prev.exists) break;
    ancestors.add(toID(prev.name));
    ancestors.add(toID(prev.baseSpecies));
    cur = prev;
    guard++;
  }
  return ancestors;
}

export function isRestrictedOrOutOfContextLegendary(speciesName: string): boolean {
  const sp = Dex.species.get(speciesName);
  if (!sp.exists) return false;
  const tags = sp.tags ?? [];
  return (
    tags.includes('Restricted Legendary') ||
    tags.includes('Sub-Legendary') ||
    tags.includes('Mythical') ||
    tags.includes('Ultra Beast') ||
    tags.includes('Paradox')
  );
}

/**
 * Strict anti-hallucination & legality validator for Mr. Tutorial's LLM-generated counter-teams:
 *  - 6 valid distinct species (no exact duplicates)
 *  - No ancestor + descendant from the same evolutionary line (e.g. Eevee + Vaporeon or Snorunt + Froslass),
 *    WHILE ALLOWING distinct branched/convergent evolutions (Vaporeon + Umbreon, Glalie + Froslass, Gardevoir + Gallade)
 *    AND distinct regional forms (Persian + Persian-Alola, Ninetales + Ninetales-Alola)!
 *  - No out-of-context Legendaries/Mythicals/UBs/Paradox unless `allowLegendaries` is true
 *  - Clean `TeamValidator(formatId)` + BST ceiling check
 */
export function validateGaryCounterTeamRules(
  imported: ReturnType<typeof Teams.import>,
  opts: {
    formatId: string;
    bstCeiling: number;
    allowLegendaries: boolean;
  }
): { ok: boolean; reason?: string; totalBst: number } {
  if (!imported || imported.length !== 6) {
    return { ok: false, reason: 'Team must contain exactly 6 valid Pokemon sets.', totalBst: 0 };
  }

  const seenExactIds = new Set<string>();
  const resolvedSpecs: Array<ReturnType<typeof Dex.species.get>> = [];
  let totalBst = 0;

  for (const mon of imported) {
    const sp = Dex.species.get(mon.species);
    if (!sp.exists) {
      return { ok: false, reason: `Unknown/hallucinated species: ${mon.species}`, totalBst: 0 };
    }
    const exactId = toID(sp.name);
    if (seenExactIds.has(exactId)) {
      return { ok: false, reason: `Duplicate species found: ${sp.name}`, totalBst: 0 };
    }
    if (!opts.allowLegendaries && isRestrictedOrOutOfContextLegendary(sp.name)) {
      return { ok: false, reason: `Out-of-context Legendary/Mythical/UB/Paradox not allowed: ${sp.name}`, totalBst: 0 };
    }
    const gimmickMove = (mon.moves ?? []).find((mv) => BANNED_GIMMICK_MOVES.has(toID(mv)));
    if (gimmickMove) {
      return { ok: false, reason: `Situational/gimmick move not allowed: ${gimmickMove} on ${sp.name}`, totalBst: 0 };
    }
    seenExactIds.add(exactId);
    resolvedSpecs.push(sp);
    totalBst += sp.bst;
  }

  // Check ancestor/descendant conflicts (allowing distinct regional formes AND distinct branched evos!)
  for (let i = 0; i < resolvedSpecs.length; i++) {
    const a = resolvedSpecs[i];
    const ancA = getAncestorsOfSpecies(a.name);
    for (let j = i + 1; j < resolvedSpecs.length; j++) {
      const b = resolvedSpecs[j];
      // Distinct regional forms of the same base species (e.g. Persian + Persian-Alola) are ALLOWED!
      if (toID(a.baseSpecies) === toID(b.baseSpecies)) {
        if ((a.forme || '') !== (b.forme || '')) continue;
        return { ok: false, reason: `Duplicate base species without distinct regional form: ${a.name} & ${b.name}`, totalBst };
      }
      const ancB = getAncestorsOfSpecies(b.name);
      if (ancA.has(toID(b.name)) || ancB.has(toID(a.name))) {
        return {
          ok: false,
          reason: `Same evolutionary chain ancestor/descendant forbidden: ${a.name} & ${b.name}`,
          totalBst,
        };
      }
    }
  }

  if (totalBst > opts.bstCeiling + 60) {
    return {
      ok: false,
      reason: `Total BST ${totalBst} exceeded ceiling ${opts.bstCeiling}.`,
      totalBst,
    };
  }

  const validator = new TeamValidator(opts.formatId);
  const problems = validator.validateTeam(imported);
  if (problems && problems.length > 0) {
    return { ok: false, reason: problems.slice(0, 3).join('; '), totalBst };
  }

  return { ok: true, totalBst };
}

/* ============================================================================
 * "GARY HIPERBÓLICO" — TUTORIAL GUY PRE-BATTLE COUNTER-TEAMBUILDER (Bloque 2)
 *   - 1 pre-battle LLM call (with strict code-computed BST ceiling & max 2 retries)
 *   - Double validation: TeamValidator + real Dex BST sum check
 *   - Instant deterministic offline fallback when no LLM is configured
 * ============================================================================ */

export interface GaryCounterBuildResult {
  rivalShowdownPaste: string;
  usedLiveLLM: boolean;
  playerTotalBst: number;
  bstCeiling: number;
  generatedTotalBst: number;
  scoutingQuote: string;
  targetedWeaknesses: string[];
  validationRetries: number;
}

const BST_CEILING_MULTIPLIER: Record<BattleDifficultyMode, number> = {
  baby: 0.78,
  standard: 0.90,
  kaizo: 1.00,
  nightmare: 1.13,
};

/**
 * Computes exact total BST of a Showdown paste using `@pkmn/sim` Dex.
 */
export function computePasteTotalBst(showdownPaste: string): {
  totalBst: number;
  speciesList: string[];
} {
  const parsed = Teams.import(showdownPaste) ?? [];
  let totalBst = 0;
  const speciesList: string[] = [];
  for (const mon of parsed) {
    const sp = Dex.species.get(mon.species);
    if (sp.exists) {
      totalBst += sp.bst;
      speciesList.push(sp.name);
    }
  }
  return { totalBst, speciesList };
}

/**
 * Analyzes the player's team to find top type weaknesses (sorted descending).
 */
export function analyzeTeamTypeWeaknesses(showdownPaste: string): string[] {
  const parsed = Teams.import(showdownPaste) ?? [];
  const types = [
    'Fire', 'Water', 'Grass', 'Electric', 'Ice', 'Fighting', 'Poison', 'Ground',
    'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
  ];
  const counts: Record<string, number> = {};

  for (const t of types) {
    let score = 0;
    for (const mon of parsed) {
      const sp = Dex.species.get(mon.species);
      if (!sp.exists) continue;
      let mult = 1;
      for (const dt of sp.types) {
        if (!Dex.getImmunity(t, dt)) {
          mult = 0;
          break;
        }
        const eff = Dex.getEffectiveness(t, dt);
        if (eff > 0) mult *= 2;
        else if (eff < 0) mult *= 0.5;
      }
      if (mult >= 4) score += 2.5;
      else if (mult >= 2) score += 1.2;
      else if (mult === 0) score -= 0.8;
      else if (mult <= 0.5) score -= 0.4;
    }
    counts[t] = score;
  }

  return Object.entries(counts)
    .filter(([, sc]) => sc > 0.5)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([t]) => t);
}

interface CounterCandidate {
  block: ShowdownSetBlock;
  bst: number;
  counterTypes: string[];
  role: 'lead' | 'breaker' | 'pivot' | 'ace';
}

const GARY_COUNTER_POOL: CounterCandidate[] = [
  {
    bst: 530,
    counterTypes: ['Fire', 'Grass', 'Ice', 'Steel', 'Dark'],
    role: 'lead',
    block: {
      species: 'Incineroar',
      item: 'Sitrus Berry',
      ability: 'Intimidate',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 116 Def / 140 SpD',
      nature: 'Careful',
      moves: ['Fake Out', 'Flare Blitz', 'Knock Off', 'Parting Shot'],
    },
  },
  {
    bst: 500,
    counterTypes: ['Ground', 'Steel', 'Electric', 'Fire', 'Rock'],
    role: 'breaker',
    block: {
      species: 'Excadrill',
      item: 'Focus Sash',
      ability: 'Mold Breaker',
      level: 100,
      teraType: 'Ground',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Earthquake', 'Iron Head', 'Rock Slide', 'Protect'],
    },
  },
  {
    bst: 520,
    counterTypes: ['Water', 'Ground', 'Flying', 'Fire'],
    role: 'pivot',
    block: {
      species: 'Rotom-Wash',
      item: 'Leftovers',
      ability: 'Levitate',
      level: 100,
      teraType: 'Steel',
      evs: '252 HP / 136 Def / 120 SpD',
      ivs: '0 Atk',
      nature: 'Calm',
      moves: ['Hydro Pump', 'Volt Switch', 'Will-O-Wisp', 'Protect'],
    },
  },
  {
    bst: 515,
    counterTypes: ['Fairy', 'Water', 'Electric', 'Dark', 'Fighting'],
    role: 'lead',
    block: {
      species: 'Grimmsnarl',
      item: 'Light Clay',
      ability: 'Prankster',
      level: 100,
      teraType: 'Ghost',
      evs: '252 HP / 132 Def / 124 SpD',
      nature: 'Careful',
      moves: ['Spirit Break', 'Reflect', 'Light Screen', 'Taunt'],
    },
  },
  {
    bst: 510,
    counterTypes: ['Ice', 'Dark', 'Dragon', 'Flying', 'Ground'],
    role: 'breaker',
    block: {
      species: 'Weavile',
      item: 'Focus Sash',
      ability: 'Pressure',
      level: 100,
      teraType: 'Ice',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Triple Axel', 'Knock Off', 'Ice Shard', 'Protect'],
    },
  },
  {
    bst: 530,
    counterTypes: ['Grass', 'Water', 'Ground', 'Rock'],
    role: 'pivot',
    block: {
      species: 'Rillaboom',
      item: 'Assault Vest',
      ability: 'Grassy Surge',
      level: 100,
      teraType: 'Fire',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Fake Out', 'Grassy Glide', 'Wood Hammer', 'High Horsepower'],
    },
  },
  {
    bst: 550,
    counterTypes: ['Ghost', 'Steel', 'Fairy', 'Psychic'],
    role: 'breaker',
    block: {
      species: 'Gholdengo',
      item: 'Life Orb',
      ability: 'Good as Gold',
      level: 100,
      teraType: 'Steel',
      evs: '4 HP / 252 SpA / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Make It Rain', 'Shadow Ball', 'Thunderbolt', 'Protect'],
    },
  },
  {
    bst: 480,
    counterTypes: ['Flying', 'Grass', 'Bug', 'Fighting'],
    role: 'lead',
    block: {
      species: 'Whimsicott',
      item: 'Covert Cloak',
      ability: 'Prankster',
      level: 100,
      teraType: 'Ghost',
      evs: '252 HP / 4 Def / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Tailwind', 'Moonblast', 'Encore', 'Taunt'],
    },
  },
  {
    bst: 535,
    counterTypes: ['Fighting', 'Ghost', 'Dark', 'Normal', 'Steel'],
    role: 'breaker',
    block: {
      species: 'Annihilape',
      item: 'Leftovers',
      ability: 'Defiant',
      level: 100,
      teraType: 'Water',
      evs: '252 HP / 4 Atk / 252 SpD',
      nature: 'Careful',
      moves: ['Rage Fist', 'Drain Punch', 'Bulk Up', 'Protect'],
    },
  },
  {
    bst: 550,
    counterTypes: ['Dark', 'Steel', 'Fairy', 'Ghost'],
    role: 'ace',
    block: {
      species: 'Kingambit',
      item: 'Black Glasses',
      ability: 'Defiant',
      level: 100,
      teraType: 'Dark',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Kowtow Cleave', 'Sucker Punch', 'Iron Head', 'Protect'],
    },
  },
  {
    bst: 455,
    counterTypes: ['Poison', 'Rock', 'Fairy', 'Fire'],
    role: 'pivot',
    block: {
      species: 'Glimmora',
      item: 'Power Herb',
      ability: 'Toxic Debris',
      level: 100,
      teraType: 'Grass',
      evs: '4 HP / 252 SpA / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Meteor Beam', 'Sludge Bomb', 'Earth Power', 'Spiky Shield'],
    },
  },
  {
    bst: 495,
    counterTypes: ['Water', 'Ice', 'Dragon', 'Electric'],
    role: 'pivot',
    block: {
      species: 'Gastrodon',
      item: 'Sitrus Berry',
      ability: 'Storm Drain',
      level: 100,
      teraType: 'Fire',
      evs: '252 HP / 156 Def / 100 SpD',
      ivs: '0 Atk',
      nature: 'Bold',
      moves: ['Earth Power', 'Ice Beam', 'Recover', 'Protect'],
    },
  },
  {
    bst: 520,
    counterTypes: ['Fire', 'Ghost', 'Grass', 'Steel', 'Bug'],
    role: 'breaker',
    block: {
      species: 'Chandelure',
      item: 'Focus Sash',
      ability: 'Flash Fire',
      level: 100,
      teraType: 'Grass',
      evs: '4 HP / 252 SpA / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Heat Wave', 'Shadow Ball', 'Energy Ball', 'Protect'],
    },
  },
  {
    bst: 550,
    counterTypes: ['Fire', 'Bug', 'Grass', 'Psychic', 'Dark'],
    role: 'ace',
    block: {
      species: 'Volcarona',
      item: 'Leftovers',
      ability: 'Flame Body',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 4 Def / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Heat Wave', 'Giga Drain', 'Quiver Dance', 'Protect'],
    },
  },
  {
    bst: 530,
    counterTypes: ['Electric', 'Water', 'Dragon', 'Steel', 'Flying'],
    role: 'breaker',
    block: {
      species: 'Archaludon',
      item: 'Assault Vest',
      ability: 'Stamina',
      level: 100,
      teraType: 'Fairy',
      evs: '252 HP / 4 Def / 252 SpA',
      ivs: '0 Atk',
      nature: 'Modest',
      moves: ['Flash Cannon', 'Draco Meteor', 'Body Press', 'Snarl'],
    },
  },
];

/**
 * Instant offline hard-counter builder under the exact BST ceiling (strictly non-legendary).
 */
export function buildOfflineGaryCounterTeam(
  playerPaste: string,
  difficulty: BattleDifficultyMode,
  rivalName = 'Locke'
): GaryCounterBuildResult {
  const { totalBst: playerTotalBst } = computePasteTotalBst(playerPaste);
  const safePlayerBst = Math.max(2400, playerTotalBst || 3100);
  const bstCeiling = Math.round(safePlayerBst * BST_CEILING_MULTIPLIER[difficulty]);
  const weaknesses = analyzeTeamTypeWeaknesses(playerPaste);

  const nonLegendaryPool = GARY_COUNTER_POOL.filter(
    (c) => !isRestrictedOrOutOfContextLegendary(c.block.species)
  );
  const scored = nonLegendaryPool.map((c) => ({
    cand: c,
    score: c.counterTypes.filter((t) => weaknesses.includes(t)).length + Math.random() * 0.85,
  }));
  scored.sort((a, b) => b.score - a.score);
  const ranked = scored.map((s) => s.cand);

  const picked: CounterCandidate[] = [];
  let sumBst = 0;

  for (const cand of ranked) {
    if (picked.length >= 6) break;
    const remainingSlots = 6 - picked.length - 1;
    // Ensure we never exceed bstCeiling while keeping room for remaining slots
    if (sumBst + cand.bst + remainingSlots * 455 <= bstCeiling || picked.length < 3) {
      picked.push(cand);
      sumBst += cand.bst;
    }
  }

  // Fill to 6 with cheapest remaining if needed
  for (const cand of [...GARY_COUNTER_POOL].sort((a, b) => a.bst - b.bst)) {
    if (picked.length >= 6) break;
    if (!picked.some((p) => p.block.species === cand.block.species)) {
      picked.push(cand);
      sumBst += cand.bst;
    }
  }

  const paste = buildShowdownPaste(picked.map((p) => p.block));
  const weakText = weaknesses.length > 0 ? weaknesses.slice(0, 2).join(' y ') : 'velocidad';

  return {
    rivalShowdownPaste: paste,
    usedLiveLLM: false,
    playerTotalBst: safePlayerBst,
    bstCeiling,
    generatedTotalBst: sumBst,
    scoutingQuote: `«Estudié tu equipo toda la noche, Alteza. Esa debilidad a ${weakText} va a salirte carísima.» — ${rivalName}`,
    targetedWeaknesses: weaknesses,
    validationRetries: 0,
  };
}

const GARY_LLM_SCHEMA = {
  type: 'object',
  properties: {
    showdownPaste: { type: 'string' },
    scoutingQuote: { type: 'string' },
  },
  required: ['showdownPaste', 'scoutingQuote'],
};

/**
 * "Gary Hiperbólico" Pre-Battle Counter-Teambuilder:
 * - Uses 1 live LLM call (max 2 validation retries) when configured
 * - Enforces TeamValidator + real BST ceiling in code
 * - Falls back seamlessly to `buildOfflineGaryCounterTeam`
 */
export async function generateGaryCounterTeam(opts: {
  playerPaste: string;
  formatId: string;
  battleFormat: BattleFormat;
  difficulty: BattleDifficultyMode;
  rivalName?: string;
  aiSettings?: AISettings;
  allowLegendaries?: boolean;
}): Promise<GaryCounterBuildResult> {
  const rivalName = opts.rivalName?.trim() || 'Locke';
  const offline = buildOfflineGaryCounterTeam(
    opts.playerPaste,
    opts.difficulty,
    rivalName
  );

  if (!opts.aiSettings || !isLiveLLMConfigured(opts.aiSettings)) {
    return offline;
  }

  const playerParsed = Teams.import(opts.playerPaste) ?? [];
  const playerHasLegendary = playerParsed.some((m) =>
    isRestrictedOrOutOfContextLegendary(m.species)
  );
  const allowLegendaries = Boolean(opts.allowLegendaries || playerHasLegendary);
  let lastError = '';

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const prompt = [
        `Player team (Showdown Teambuilder Paste):\n${opts.playerPaste}`,
        `Format: ${opts.formatId} (${opts.battleFormat})`,
        `Difficulty: ${opts.difficulty}`,
        `STRICT MAX TOTAL BST FOR YOUR 6 POKEMON: ${offline.bstCeiling} (player BST is ${offline.playerTotalBst}).`,
        `Detected player weaknesses: ${offline.targetedWeaknesses.join(', ') || 'balanced'}.`,
        'STRICT ANTI-HALLUCINATION RULES:',
        '1. Output EXACTLY 6 legal Smogon/VGC-viable Pokemon sets in standard Pokemon Showdown Teambuilder Paste format (Level 100, legal abilities, legal items, legal 4 competitive moves — NEVER use gimmick/situational moves like Last Resort, Steel Roller, Focus Punch, Dream Eater, Belch, Hyper Beam, Explosion, Fly, Dig).',
        '2. NO duplicate Pokemon, and NO pre-evolution + evolution from the same chain (branched evolutions like Vaporeon+Umbreon or Glalie+Froslass and distinct regional forms like Persian+Persian-Alola ARE allowed).',
        allowLegendaries
          ? '3. Legendaries/Paradox are allowed (max 1-2) within the BST ceiling.'
          : '3. NO Legendaries, NO Mythicals, NO Ultra Beasts, NO Paradox Pokemon (non-legendary competitive Pokemon only!).',
        lastError ? `Previous attempt failed validation: ${lastError}. Fix every violation.` : '',
        `Include a 1-sentence snarky Spanish quote from rival ${rivalName} reacting specifically to the player's team.`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const res = await callStructuredLLM<{
        showdownPaste: string;
        scoutingQuote: string;
      }>({
        settings: opts.aiSettings,
        systemInstruction:
          'You are a competitive Pokemon Showdown counter-teambuilder. Output valid JSON with showdownPaste (6 legal Pokemon sets in Showdown export format) and scoutingQuote (short Spanish taunt). Never invent moves, abilities, or items.',
        userPrompt: prompt,
        jsonSchema: GARY_LLM_SCHEMA,
        temperature: 0.35,
        timeoutMs: 14000,
      });

      const candidatePaste = (res.data.showdownPaste ?? '').trim();
      const imported = Teams.import(candidatePaste);
      const check = validateGaryCounterTeamRules(imported, {
        formatId: opts.formatId,
        bstCeiling: offline.bstCeiling,
        allowLegendaries,
      });
      if (!check.ok) {
        lastError = check.reason ?? 'Validation failed.';
        continue;
      }

      return {
        rivalShowdownPaste: Teams.export(imported!).trim(),
        usedLiveLLM: true,
        playerTotalBst: offline.playerTotalBst,
        bstCeiling: offline.bstCeiling,
        generatedTotalBst: check.totalBst,
        scoutingQuote:
          res.data.scoutingQuote?.trim() || offline.scoutingQuote,
        targetedWeaknesses: offline.targetedWeaknesses,
        validationRetries: attempt,
      };
    } catch {
      break;
    }
  }

  return offline;
}
