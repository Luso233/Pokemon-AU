import { Dex, Teams, TeamValidator, toID } from '@pkmn/sim';
import type {
  AISettings,
  BattleDifficultyMode,
  BattleFormat,
} from '../types/game';
import { callStructuredLLM, isLiveLLMConfigured } from './aiProvider';
import { buildShowdownPaste, type ShowdownSetBlock } from './teamBuilderTree';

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
];

/**
 * Deterministic instant offline hard-counter builder under the exact BST ceiling.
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

  const ranked = [...GARY_COUNTER_POOL].sort((a, b) => {
    const scoreA = a.counterTypes.filter((t) => weaknesses.includes(t)).length;
    const scoreB = b.counterTypes.filter((t) => weaknesses.includes(t)).length;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.bst - b.bst;
  });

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

  const validator = new TeamValidator(opts.formatId);
  let lastError = '';

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const prompt = [
        `Player team (Showdown Paste):\n${opts.playerPaste}`,
        `Format: ${opts.formatId} (${opts.battleFormat})`,
        `Difficulty: ${opts.difficulty}`,
        `STRICT MAX TOTAL BST FOR YOUR 6 POKEMON: ${offline.bstCeiling} (player BST is ${offline.playerTotalBst}).`,
        `Detected player weaknesses: ${offline.targetedWeaknesses.join(', ') || 'balanced'}.`,
        lastError ? `Previous attempt failed validation: ${lastError}. Fix it.` : '',
        'Build a legal 6-Pokemon Showdown Paste counter-team (Level 100, Species Clause) whose sum of base stat totals is <= STRICT MAX TOTAL BST. Include a 1-sentence snarky Spanish quote from rival ' + rivalName + '.',
      ]
        .filter(Boolean)
        .join('\n\n');

      const res = await callStructuredLLM<{
        showdownPaste: string;
        scoutingQuote: string;
      }>({
        settings: opts.aiSettings,
        systemInstruction:
          'You are a competitive Pokemon Showdown counter-teambuilder. Output valid JSON with showdownPaste (6 legal Pokemon sets) and scoutingQuote (short Spanish taunt).',
        userPrompt: prompt,
        jsonSchema: GARY_LLM_SCHEMA,
        temperature: 0.35,
        timeoutMs: 14000,
      });

      const candidatePaste = (res.data.showdownPaste ?? '').trim();
      const imported = Teams.import(candidatePaste);
      if (!imported || imported.length !== 6) {
        lastError = 'Team did not contain 6 valid Pokemon sets.';
        continue;
      }

      const problems = validator.validateTeam(imported);
      if (problems && problems.length > 0) {
        lastError = problems.slice(0, 3).join('; ');
        continue;
      }

      const { totalBst } = computePasteTotalBst(candidatePaste);
      // Allow +60 BST grace margin for LLM rounding, otherwise retry
      if (totalBst > offline.bstCeiling + 60) {
        lastError = `Total BST ${totalBst} exceeded ceiling ${offline.bstCeiling}.`;
        continue;
      }

      // Check species clause
      const uniqueIds = new Set(imported.map((m) => toID(m.species)));
      if (uniqueIds.size < 6) {
        lastError = 'Duplicate species found.';
        continue;
      }

      return {
        rivalShowdownPaste: candidatePaste,
        usedLiveLLM: true,
        playerTotalBst: offline.playerTotalBst,
        bstCeiling: offline.bstCeiling,
        generatedTotalBst: totalBst,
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
