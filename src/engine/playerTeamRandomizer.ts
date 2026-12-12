import { Dex, Teams, TeamValidator, toID } from '@pkmn/sim';
import type { AISettings, BattleFormat, PlayerSaveProfile } from '../types/game';
import { callStructuredLLM, isLiveLLMConfigured } from './aiProvider';
import { buildShowdownPaste, type ShowdownSetBlock } from './teamBuilderTree';
import { isRestrictedOrOutOfContextLegendary } from './garyCounterTeambuilder';
import {
  BANNED_GIMMICK_MOVES,
  COMPETITIVE_STAPLE_MOVES,
  getSmogonSetSync,
  preloadSmogonSets,
  smogonSetToShowdownBlock,
} from './smogonSetsService';

export interface PlayerRandomTeamResult {
  showdownPaste: string;
  usedLiveLLM: boolean;
  speciesNames: string[];
  totalBst: number;
  strategyNote: string;
}

const COMP_ITEMS_PHYSICAL = [
  'Life Orb',
  'Choice Band',
  'Focus Sash',
  'Clear Amulet',
  'Assault Vest',
  'Sitrus Berry',
];
const COMP_ITEMS_SPECIAL = [
  'Life Orb',
  'Choice Specs',
  'Focus Sash',
  'Covert Cloak',
  'Sitrus Berry',
  'Leftovers',
];
const COMP_ITEMS_BULKY = [
  'Leftovers',
  'Sitrus Berry',
  'Rocky Helmet',
  'Assault Vest',
  'Heavy-Duty Boots',
  'Safety Goggles',
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Collects legal moves for a species using `@pkmn/sim` Dex learnset (sync-safe fallback).
 */
function pickLegalMovesForSpecies(
  speciesName: string,
  preferPhysical: boolean,
  isDoubles: boolean,
  allowStatus = true
): string[] {
  const sp = Dex.species.get(speciesName);
  const spTypes = new Set(sp.types);
  const learnsetData = (
    Dex.data.Learnsets as Record<string, { learnset?: Record<string, string[]> }> | undefined
  )?.[sp.id]?.learnset;
  const baseLearnsetData = sp.baseSpecies
    ? (
        Dex.data.Learnsets as Record<string, { learnset?: Record<string, string[]> }> | undefined
      )?.[toID(sp.baseSpecies)]?.learnset
    : undefined;

  const rawMoveIds = Object.keys(learnsetData ?? baseLearnsetData ?? {});
  const stabAttacks: Array<{ name: string; score: number }> = [];
  const coverageAttacks: Array<{ name: string; score: number }> = [];
  const supportMoves: Array<{ name: string; score: number }> = [];

  const desiredCat = preferPhysical ? 'Physical' : 'Special';

  for (const mid of rawMoveIds) {
    const mv = Dex.moves.get(mid);
    if (!mv.exists || (mv.isNonstandard === 'Past' && mv.isMax)) continue;
    if (mv.isZ || mv.isMax) continue;
    if (BANNED_GIMMICK_MOVES.has(mv.id)) continue;
    if (mv.category === 'Status') {
      if (
        ['protect', 'detect', 'spikyshield', 'kingsshield', 'banefulbunker', 'tailwind', 'trickroom', 'helpinghand', 'willowisp', 'thunderwave', 'taunt', 'encore', 'recover', 'roost', 'slackoff', 'swordsdance', 'nastyplot', 'calmmind', 'dragondance', 'partingshot', 'fakeout'].includes(
          mv.id
        )
      ) {
        const prio =
          mv.id === 'protect' || mv.id === 'detect'
            ? isDoubles
              ? 110
              : 45
            : ['tailwind', 'swordsdance', 'nastyplot', 'calmmind', 'dragondance', 'recover', 'roost', 'partingshot'].includes(
                  mv.id
                )
              ? 90
              : 70;
        supportMoves.push({ name: mv.name, score: prio + Math.random() * 15 });
      }
      continue;
    }

    if (mv.basePower < 45) continue;
    // Skip two-turn charge / recoil-selfdestruct traps
    if (mv.flags?.charge || mv.flags?.recharge || mv.selfdestruct) {
      continue;
    }
    const accFactor = mv.accuracy === true ? 1 : mv.accuracy / 100;
    const catMatch = mv.category === desiredCat ? 1.25 : 0.45;
    const stapleBonus = COMPETITIVE_STAPLE_MOVES.has(mv.id) ? 45 : 0;
    const spreadBonus =
      isDoubles && (mv.target === 'allAdjacentFoes' || mv.target === 'allAdjacent') ? 1.12 : 1;
    const score =
      mv.basePower * accFactor * catMatch * spreadBonus + stapleBonus + Math.random() * 10;

    if (spTypes.has(mv.type)) {
      stabAttacks.push({ name: mv.name, score });
    } else {
      coverageAttacks.push({ name: mv.name, score });
    }
  }

  stabAttacks.sort((a, b) => b.score - a.score);
  coverageAttacks.sort((a, b) => b.score - a.score);
  supportMoves.sort((a, b) => b.score - a.score);

  const chosen: string[] = [];
  const addUnique = (name?: string) => {
    if (name && !chosen.includes(name) && chosen.length < 4) {
      chosen.push(name);
    }
  };

  // Up to 2 STAB (one per type if dual-type)
  const usedStabTypes = new Set<string>();
  for (const s of stabAttacks) {
    const t = Dex.moves.get(s.name).type;
    if (!usedStabTypes.has(t)) {
      addUnique(s.name);
      usedStabTypes.add(t);
    }
    if (chosen.length >= 2) break;
  }
  if (chosen.length === 0 && stabAttacks[0]) addUnique(stabAttacks[0].name);

  // 1-2 Coverage attacks
  for (const c of coverageAttacks) {
    if (chosen.length >= (isDoubles && allowStatus ? 3 : 4)) break;
    addUnique(c.name);
  }

  // 1 Support / Protect (only when not Choice-locked!)
  if (allowStatus && supportMoves[0] && chosen.length < 4) {
    addUnique(supportMoves[0].name);
  }

  // Fill remaining slots
  for (const pool of [coverageAttacks, stabAttacks, supportMoves]) {
    for (const m of pool) {
      if (chosen.length >= 4) break;
      addUnique(m.name);
    }
  }

  if (chosen.length === 0) {
    return ['Tackle', 'Protect', 'Substitute', 'Rest'];
  }
  return chosen.slice(0, 4);
}

function buildCompetitiveSetForSpecies(
  speciesName: string,
  isDoubles: boolean
): { block: ShowdownSetBlock; fromSmogon: boolean } {
  // Priority #1: Official Smogon competitive set (first recommended Smogon analysis!)
  const smogon = getSmogonSetSync(speciesName, isDoubles);
  if (smogon) {
    return { block: smogonSetToShowdownBlock(smogon), fromSmogon: true };
  }

  const sp = Dex.species.get(speciesName);
  const bs = sp.baseStats;
  const preferPhysical = bs.atk >= bs.spa;
  const isBulky = bs.hp + bs.def + bs.spd >= 285 && Math.max(bs.atk, bs.spa) < 110;

  const abilities = Object.values(sp.abilities).filter(Boolean);
  const ability = abilities[Math.floor(Math.random() * abilities.length)] || 'Pressure';

  const itemPool = isBulky
    ? COMP_ITEMS_BULKY
    : preferPhysical
      ? COMP_ITEMS_PHYSICAL
      : COMP_ITEMS_SPECIAL;
  const item = itemPool[Math.floor(Math.random() * itemPool.length)];

  const nature = isBulky
    ? preferPhysical
      ? 'Careful'
      : 'Calm'
    : preferPhysical
      ? bs.spe >= 85
        ? 'Jolly'
        : 'Adamant'
      : bs.spe >= 85
        ? 'Timid'
        : 'Modest';

  const evs = isBulky
    ? '252 HP / 128 Def / 128 SpD'
    : preferPhysical
      ? bs.spe >= 80
        ? '4 HP / 252 Atk / 252 Spe'
        : '252 HP / 252 Atk / 4 SpD'
      : bs.spe >= 80
        ? '4 HP / 252 SpA / 252 Spe'
        : '252 HP / 252 SpA / 4 SpD';

  const isChoiceLocked = item === 'Choice Band' || item === 'Choice Specs';
  const moves = pickLegalMovesForSpecies(sp.name, preferPhysical, isDoubles, !isChoiceLocked);

  return {
    fromSmogon: false,
    block: {
      species: sp.name,
      item,
      ability,
      level: 100,
      teraType: sp.types[0] || 'Normal',
      evs,
      ivs: preferPhysical ? undefined : '0 Atk',
      nature,
      moves,
    },
  };
}

/**
 * Collects all eligible species from the player's PC box & unlocked Pokédex.
 */
export function getAvailablePoolForRandomizer(
  profile: PlayerSaveProfile,
  opts?: { allowLegendaries?: boolean }
): string[] {
  const poolSet = new Set<string>();
  const allowLeg = Boolean(opts?.allowLegendaries || profile.devModeEnabled);

  for (const inst of profile.pokemonBox ?? []) {
    if (inst.zone === 'graveyard') continue;
    const sp = Dex.species.get(inst.species);
    if (!sp.exists || sp.isNonstandard === 'CAP' || sp.isNonstandard === 'Custom') continue;
    if (!allowLeg && isRestrictedOrOutOfContextLegendary(sp.name)) continue;
    poolSet.add(sp.name);
  }

  for (const spName of profile.unlockedPokedex ?? []) {
    const sp = Dex.species.get(spName);
    if (!sp.exists || sp.isNonstandard === 'CAP' || sp.isNonstandard === 'Custom') continue;
    if (sp.forme && /mega|gmax|totem|eternamax/i.test(sp.forme)) continue;
    if (!allowLeg && isRestrictedOrOutOfContextLegendary(sp.name)) continue;
    poolSet.add(sp.name);
  }

  // Fallback if somehow fewer than 6 species exist
  if (poolSet.size < 6) {
    for (const fallback of [
      'Arcanine',
      'Gardevoir',
      'Corviknight',
      'Rotom-Wash',
      'Gastrodon',
      'Kingambit',
      'Garchomp',
      'Dragapult',
    ]) {
      poolSet.add(fallback);
    }
  }

  return Array.from(poolSet);
}

/**
 * Instant local randomizer picking 6 type-diverse competitive sets from the player's available pool.
 */
export function buildLocalRandomPlayerTeam(opts: {
  profile: PlayerSaveProfile;
  battleFormat: BattleFormat;
  allowLegendaries?: boolean;
}): PlayerRandomTeamResult {
  const isDoubles = opts.battleFormat === 'doubles' || opts.battleFormat === 'triples';
  const pool = getAvailablePoolForRandomizer(opts.profile, {
    allowLegendaries: opts.allowLegendaries,
  });

  // Prefer fully-evolved species (higher BST) so randomized teams feel genuinely playable!
  const fullyEvolved = pool.filter((s) => {
    const sp = Dex.species.get(s);
    return sp.exists && (!sp.evos || sp.evos.length === 0) && sp.bst >= 420;
  });
  const sourcePool = fullyEvolved.length >= 6 ? fullyEvolved : pool;
  const shuffled = shuffleArray(sourcePool);

  const picked: string[] = [];
  const usedBase = new Set<string>();
  const typeCounts: Record<string, number> = {};

  for (const name of shuffled) {
    if (picked.length >= 6) break;
    const sp = Dex.species.get(name);
    const baseKey = toID(sp.baseSpecies);
    if (usedBase.has(baseKey)) continue;
    // Encourage type diversity (avoid stacking 3+ of the same type)
    const overcrowded = sp.types.some((t) => (typeCounts[t] ?? 0) >= 2);
    if (overcrowded && shuffled.length > 20) continue;

    picked.push(sp.name);
    usedBase.add(baseKey);
    for (const t of sp.types) {
      typeCounts[t] = (typeCounts[t] ?? 0) + 1;
    }
  }

  // Fill to 6 if strict diversity skipped too many
  for (const name of shuffled) {
    if (picked.length >= 6) break;
    if (!picked.includes(name)) picked.push(name);
  }

  const built = picked.map((s) => buildCompetitiveSetForSpecies(s, isDoubles));
  const blocks = built.map((b) => b.block);
  const smogonCount = built.filter((b) => b.fromSmogon).length;
  const totalBst = picked.reduce((acc, s) => acc + (Dex.species.get(s).bst || 0), 0);

  return {
    showdownPaste: buildShowdownPaste(blocks),
    usedLiveLLM: false,
    speciesNames: picked,
    totalBst,
    strategyNote:
      smogonCount > 0
        ? `Escuadrón competitivo (${smogonCount}/6 sets reales de Smogon · ${totalBst} BST) desde tu pool de ${pool.length} especies.`
        : `Escuadrón competitivo local (${picked.length}/6 · ${totalBst} BST) armado desde tu pool de ${pool.length} especies.`,
  };
}

const PLAYER_RANDOM_SCHEMA = {
  type: 'object',
  properties: {
    showdownPaste: { type: 'string' },
    strategyNote: { type: 'string' },
  },
  required: ['showdownPaste', 'strategyNote'],
};

/**
 * Generates a cohesive random player team using the configured LLM (restricted to unlocked/PC species),
 * falling back seamlessly to `buildLocalRandomPlayerTeam`.
 */
export async function generateRandomPlayerTeam(opts: {
  profile: PlayerSaveProfile;
  formatId: string;
  battleFormat: BattleFormat;
  aiSettings?: AISettings;
  preferLLM?: boolean;
}): Promise<PlayerRandomTeamResult> {
  // Ensure official Smogon Gen 9 + Doubles OU sets are loaded before building!
  await preloadSmogonSets();

  const local = buildLocalRandomPlayerTeam({
    profile: opts.profile,
    battleFormat: opts.battleFormat,
    allowLegendaries: opts.profile.devModeEnabled,
  });

  if (!opts.preferLLM || !opts.aiSettings || !isLiveLLMConfigured(opts.aiSettings)) {
    return local;
  }

  const pool = getAvailablePoolForRandomizer(opts.profile, {
    allowLegendaries: opts.profile.devModeEnabled,
  });
  const poolIdSet = new Set(pool.map((s) => toID(s)));
  const samplePool = shuffleArray(pool).slice(0, 42);

  try {
    const prompt = [
      `Build a viable, Smogon-standard 6-Pokemon competitive team for format ${opts.formatId} (${opts.battleFormat}).`,
      `YOU MUST PICK ALL 6 POKEMON STRICTLY FROM THIS AVAILABLE POOL:\n${samplePool.join(', ')}`,
      'Rules:',
      '1. Output standard Pokemon Showdown Teambuilder Paste (Level 100, legal items, legal abilities, legal 4 moves, EVs, Nature).',
      '2. Use ONLY genuinely viable Smogon/VGC competitive movesets. STRICTLY FORBIDDEN gimmick/situational moves: Last Resort, Steel Roller, Focus Punch, Dream Eater, Belch, Synchronoise, Hyper Beam, Giga Impact, Explosion, Self-Destruct, Fly, Dig, Dive, Bounce, Snore, Sleep Talk, Fling, Natural Gift.',
      '3. No duplicate species, no invented moves/items.',
      '4. Include a 1-sentence Spanish strategyNote explaining the team synergy.',
    ].join('\n\n');

    const res = await callStructuredLLM<{
      showdownPaste: string;
      strategyNote: string;
    }>({
      settings: opts.aiSettings,
      systemInstruction:
        'You are a top Smogon & VGC competitive Pokemon teambuilder. Output valid JSON with showdownPaste (6 legal, standard Smogon-viable Pokemon sets from the provided pool) and strategyNote (short Spanish explanation). Never use gimmick moves like Last Resort, Steel Roller, or Focus Punch.',
      userPrompt: prompt,
      jsonSchema: PLAYER_RANDOM_SCHEMA,
      temperature: 0.55,
      timeoutMs: 14000,
    });

    const imported = Teams.import((res.data.showdownPaste ?? '').trim());
    if (!imported || imported.length !== 6) return local;

    const hasBannedGimmick = imported.some((m) =>
      (m.moves ?? []).some((mv) => BANNED_GIMMICK_MOVES.has(toID(mv)))
    );
    if (hasBannedGimmick) return local;

    const allInPool = imported.every((m) => {
      const sp = Dex.species.get(m.species);
      return sp.exists && (poolIdSet.has(toID(sp.name)) || poolIdSet.has(toID(sp.baseSpecies)));
    });
    if (!allInPool) return local;

    const validator = new TeamValidator(opts.formatId);
    const problems = validator.validateTeam(imported);
    if (problems && problems.length > 0) return local;

    const speciesNames = imported.map((m) => Dex.species.get(m.species).name);
    const totalBst = speciesNames.reduce((acc, s) => acc + (Dex.species.get(s).bst || 0), 0);

    return {
      showdownPaste: Teams.export(imported).trim(),
      usedLiveLLM: true,
      speciesNames,
      totalBst,
      strategyNote:
        res.data.strategyNote?.trim() ||
        `Equipo sinérgico IA (${totalBst} BST) armado desde tu pool disponible.`,
    };
  } catch {
    return local;
  }
}
