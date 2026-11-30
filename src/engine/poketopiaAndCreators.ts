import { Teams } from '@pkmn/sim';
import {
  CAMPAIGN_DOUBLES_FORMAT_ID,
  CAMPAIGN_SINGLES_FORMAT_ID,
  type BattleDifficultyMode,
  type ChapterDefinition,
  type ResolvedBattleConfig,
  type StoryFlags,
} from '../types/game';
import { buildShowdownPaste, type ShowdownSetBlock } from './teamBuilderTree';

/* ============================================================================
 * POKÉTOPIA BATTLE FRONTIER (PBR) & MINI-SERIE RETOS DE CREADORES (Bloque 5)
 *   - Copa Stargazer (Back-to-Back con curación entre rondas → Final vs Vespera)
 *   - Coliseo Neón (Ruleta de Dardos 3v3 mezclando 6+6 Pokémon)
 *   - Coliseo Magma / Cascada (Inverse Mod)
 *   - Coliseo Patio / Neblina (Clima Caótico)
 *   - Reto Creador 1: Orre Colosseum Sin GBA (Magpie Labs · Gen 3 Dobles)
 *   - Reto Creador 2: May en Ruta 110 ("La Speedrun Killer")
 *   - Reto Creador 3: Campeón Mundial VGC (Tributo Wolfe Glick)
 * ============================================================================ */

/**
 * Coliseo Neón Roulette (PBR): mixes all 12 Pokémon (6 player + 6 rival)
 * and deals 3 random Pokémon to P1 and 3 random Pokémon to P2!
 */
export function spinNeonRouletteTeams(
  playerPaste: string,
  rivalPaste: string,
  seed?: number
): { p1RoulettePaste: string; p2RoulettePaste: string; p1Species: string[]; p2Species: string[] } {
  const p1Sets = Teams.import(playerPaste) ?? [];
  const p2Sets = Teams.import(rivalPaste) ?? [];
  const pool = [...p1Sets, ...p2Sets];
  // Deterministic LCG when seed is supplied (for reproducible tests), else Math.random
  let s = typeof seed === 'number' ? seed : Math.floor(Math.random() * 1000000);
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const dealtP1 = pool.slice(0, 3);
  const dealtP2 = pool.slice(3, 6);
  return {
    p1RoulettePaste: Teams.export(dealtP1),
    p2RoulettePaste: Teams.export(dealtP2),
    p1Species: dealtP1.map((m) => m.species),
    p2Species: dealtP2.map((m) => m.species),
  };
}

/* ---------- Magpie Labs: Orre Colosseum Sin GBA (Gen 3 Doubles) ---------- */
export function buildMagpieOrrePlayerTeam(
  difficulty: BattleDifficultyMode = 'kaizo'
): ShowdownSetBlock[] {
  if (difficulty === 'baby') {
    return [
      { species: 'Groudon', item: 'Lum Berry', ability: 'Drought', level: 100, evs: '252 Atk / 4 Def / 252 Spe', nature: 'Adamant', moves: ['Earthquake', 'Rock Slide', 'Overheat', 'Protect'] },
      { species: 'Mewtwo', item: 'Leftovers', ability: 'Pressure', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Psychic', 'Ice Beam', 'Thunderbolt', 'Protect'] },
      { species: 'Rayquaza', item: 'Choice Band', ability: 'Air Lock', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Extreme Speed', 'Earthquake', 'Rock Slide', 'Aerial Ace'] },
      { species: 'Kyogre', item: 'Leftovers', ability: 'Drizzle', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Modest', moves: ['Water Spout', 'Thunder', 'Ice Beam', 'Protect'] },
      { species: 'Latios', item: 'Soul Dew', ability: 'Levitate', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Dragon Claw', 'Psychic', 'Thunderbolt', 'Protect'] },
      { species: 'Metagross', item: 'Leftovers', ability: 'Clear Body', level: 100, evs: '252 HP / 252 Atk / 4 Spe', nature: 'Adamant', moves: ['Meteor Mash', 'Earthquake', 'Explosion', 'Protect'] },
    ];
  }
  // Exact 6-Pokémon Cherrypicked No-GBA Switch 2 Team (Magpie Labs!)
  return [
    { species: 'Snorlax', item: 'Leftovers', ability: 'Thick Fat', level: 60, nature: 'Adamant', moves: ['Self-Destruct', 'Body Slam', 'Shadow Ball', 'Curse'] },
    { species: 'Salamence', item: 'Lum Berry', ability: 'Intimidate', level: 60, nature: 'Adamant', moves: ['Dragon Dance', 'Earthquake', 'Aerial Ace', 'Double-Edge'] },
    { species: 'Tauros', item: 'Choice Band', ability: 'Intimidate', level: 60, nature: 'Jolly', moves: ['Body Slam', 'Earthquake', 'Hyper Beam', 'Icy Wind'] },
    { species: 'Marowak', item: 'Thick Club', ability: 'Lightning Rod', level: 60, nature: 'Adamant', moves: ['Protect', 'Earthquake', 'Rock Slide', 'Swords Dance'] },
    { species: 'Lapras', item: 'Mystic Water', ability: 'Water Absorb', level: 60, nature: 'Modest', moves: ['Hydro Pump', 'Ice Beam', 'Thunderbolt', 'Protect'] },
    { species: 'Zapdos', item: 'Magnet', ability: 'Pressure', level: 60, nature: 'Timid', moves: ['Thunderbolt', 'Hidden Power Ice', 'Drill Peck', 'Protect'] },
  ];
}

export function resolveMagpieOrreBattle(
  flags: StoryFlags = {},
  difficulty: BattleDifficultyMode = 'kaizo'
): ResolvedBattleConfig {
  const playerBlocks = buildMagpieOrrePlayerTeam(difficulty);
  const rivalBlocks: ShowdownSetBlock[] = [
    { species: 'Dusclops', item: 'Bright Powder', ability: 'Pressure', level: 60, evs: '252 HP / 128 Def / 128 SpD', nature: 'Calm', moves: ['Will-O-Wisp', 'Confuse Ray', 'Protect', 'Night Shade'] },
    { species: 'Metagross', item: 'Lum Berry', ability: 'Clear Body', level: 60, evs: '252 HP / 252 Atk / 4 Spe', nature: 'Adamant', moves: ['Meteor Mash', 'Earthquake', 'Explosion', 'Protect'] },
    { species: 'Breloom', item: 'Focus Band', ability: 'Effect Spore', level: 60, evs: '4 HP / 252 Atk / 252 Spe', nature: 'Jolly', moves: ['Spore', 'Sky Uppercut', 'Mach Punch', 'Protect'] },
    { species: 'Heracross', item: 'Salac Berry', ability: 'Swarm', level: 60, evs: '4 HP / 252 Atk / 252 Spe', nature: 'Jolly', moves: ['Endure', 'Reversal', 'Megahorn', 'Protect'] },
    { species: 'Gengar', item: 'Lum Berry', ability: 'Levitate', level: 60, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Thunderbolt', 'Ice Punch', 'Destiny Bond', 'Protect'] },
    { species: 'Starmie', item: 'Petaya Berry', ability: 'Natural Cure', level: 60, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Surf', 'Psychic', 'Ice Beam', 'Protect'] },
  ];

  return {
    chapterId: 'creator-orre-magpie',
    format: 'doubles',
    formatId: 'gen3doublesou' as ResolvedBattleConfig['formatId'],
    formatLabel: 'Gen 3 Dobles · Orre Colosseum (Sin GBA)',
    playerName: 'Retador (Run Magpie Labs)',
    playerCharId: 'prince',
    rivalName: 'Maestro del Coliseo Orre',
    rivalTitle: 'Torneo Final XD · Sin EVs ni Transferencia GBA',
    rivalCharId: 'colossus_keeper',
    arenaTheme: 'underground-ring',
    playerTeamSummary:
      difficulty === 'baby'
        ? 'Baby Mode: Groudon, Mewtwo, Rayquaza, Kyogre, Latios, Metagross'
        : 'Equipo Magpie Labs (Snorlax, Salamence, Tauros CB, Marowak, Lapras, Zapdos)',
    rivalTeamSummary: 'Arquetipo Orre Colosseum: Spore, Bright Powder, Endure+Reversal y Protect+Explosion',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 2,
      totalSlots: 6,
      intelLabel: 'Orre Colosseum · Sin Objetos Curativos',
      intelNote:
        'Sin EVs ni crianza de GBA. Administra Protect + Self-Destruct de Snorlax, el Choice Lock de Tauros y las amenazas de Spore/Explosion.',
      levelCap: 60,
      hasBossAce: true,
      bossAceWarning: 'Metagross (Explosion) y Heracross (Endure + Salac Reversal) castigan cualquier descuido.',
    },
    scriptedEnemyRules: [],
    traces: [
      {
        id: 'magpie-rules',
        category: 'player-roster',
        choiceLabel: `Regla Magpie Labs (${difficulty})`,
        flagKey: 'creator_challenge',
        flagValue: 'orre_magpie',
        effectTitle: 'Orre Colosseum Sin GBA (Switch 2 Isolated)',
        effectDetail:
          'Baby: Groudon/Mewtwo/Rayquaza libres · Normal: Gen 3 sin Ubers/Wobbuffet · Difícil+: Lock al equipo exacto de Magpie Labs.',
      },
    ],
    flags,
  };
}

/* ---------- May en Ruta 110 ("La Speedrun Killer") ---------- */
export function resolveMayRoute110Battle(
  flags: StoryFlags = {},
  difficulty: BattleDifficultyMode = 'kaizo'
): ResolvedBattleConfig {
  const playerBlocks: ShowdownSetBlock[] =
    difficulty === 'baby'
      ? [
          { species: 'Deoxys-Attack', item: 'Life Orb', ability: 'Pressure', level: 50, evs: '4 Atk / 252 SpA / 252 Spe', nature: 'Naive', moves: ['Psycho Boost', 'Ice Beam', 'Thunderbolt', 'Superpower'] },
        ]
      : difficulty === 'standard'
        ? [
            { species: 'Marshtomp', item: 'Oran Berry', ability: 'Torrent', level: 21, nature: 'Adamant', moves: ['Mud Shot', 'Water Gun', 'Tackle', 'Protect'] },
            { species: 'Swellow', item: 'Oran Berry', ability: 'Guts', level: 20, nature: 'Jolly', moves: ['Wing Attack', 'Quick Attack', 'Endeavor', 'Focus Energy'] },
            { species: 'Electrike', item: 'Cheri Berry', ability: 'Static', level: 19, nature: 'Timid', moves: ['Spark', 'Quick Attack', 'Thunder Wave', 'Howl'] },
          ]
        : [
            // Speedrunner Marshtomp under-leveled solo/duo run!
            { species: 'Marshtomp', item: 'Persim Berry', ability: 'Torrent', level: 19, nature: 'Brave', moves: ['Mud Shot', 'Water Gun', 'Rock Tomb', 'Bide'] },
            { species: 'Wingull', item: 'Oran Berry', ability: 'Keen Eye', level: 16, nature: 'Modest', moves: ['Wing Attack', 'Water Gun', 'Supersonic', 'Quick Attack'] },
          ];

  const isSuperMay = difficulty === 'nightmare';
  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Wailmer',
      item: isSuperMay ? 'Sitrus Berry' : undefined,
      ability: 'Water Veil',
      level: isSuperMay ? 23 : 18,
      nature: 'Modest',
      moves: isSuperMay
        ? ['Water Pulse', 'Rollout', 'Ice Beam', 'Rest']
        : ['Water Gun', 'Rollout', 'Whirlpool', 'Splash'],
    },
    {
      species: 'Slugma',
      item: isSuperMay ? 'Quick Claw' : undefined,
      ability: 'Flame Body',
      level: isSuperMay ? 23 : 18,
      nature: 'Modest',
      moves: isSuperMay
        ? ['Flamethrower', 'Yawn', 'Rock Slide', 'Light Screen']
        : ['Ember', 'Yawn', 'Smog', 'Rock Throw'],
    },
    {
      species: 'Grovyle',
      item: isSuperMay ? 'Miracle Seed' : 'Oran Berry',
      ability: 'Overgrow',
      level: isSuperMay ? 26 : 20,
      nature: 'Timid',
      moves: isSuperMay
        ? ['Leaf Blade', 'Giga Drain', 'Quick Attack', 'Pursuit']
        : ['Leaf Blade', 'Absorb', 'Quick Attack', 'Pursuit'],
    },
  ];

  return {
    chapterId: 'creator-may-route110',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: isSuperMay
      ? 'Singles · SUPER MAY (Ruta 110 · Diablo)'
      : 'Singles · May en Ruta 110 (Speedrun Killer)',
    playerName: difficulty === 'baby' ? 'Príncipe (Deoxys)' : 'Speedrunner de Hoenn',
    playerCharId: 'prince',
    rivalName: isSuperMay ? 'SUPER MAY ★' : 'Rival de Ruta 110',
    rivalTitle: isSuperMay
      ? 'Destructora de World Records · Nv. 23–26'
      : 'El Muro Infame de Hoenn · Nv. 18–20',
    rivalCharId: 'court_duelist',
    arenaTheme: 'sunlit-courtyard',
    playerTeamSummary:
      difficulty === 'baby'
        ? 'Deoxys-Attack Nv. 50 (Sin Piedad)'
        : 'Escuadrón Speedrun (Marshtomp Nv. 19–21)',
    rivalTeamSummary: `Wailmer, Slugma y Grovyle (Leaf Blade ×4 vs Marshtomp)`,
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Speedrun Killer · Ruta 110',
      intelNote:
        'Un solo Leaf Blade de Grovyle borra a Marshtomp (×4). ¡Maneja el daño de entrada y los turnos de Yawn de Slugma!',
      levelCap: isSuperMay ? 26 : 20,
      hasBossAce: true,
      bossAceWarning: 'Grovyle con Leaf Blade y Overgrow ha terminado miles de runs.',
    },
    scriptedEnemyRules: [],
    traces: [],
    flags,
  };
}

/* ---------- Tributo Campeón Mundial VGC: Wolfe Glick ---------- */
export function resolveWolfeVgcBattle(flags: StoryFlags = {}): ResolvedBattleConfig {
  const playerBlocks: ShowdownSetBlock[] = [
    { species: 'Incineroar', item: 'Safety Goggles', ability: 'Intimidate', level: 50, teraType: 'Ghost', evs: '244 HP / 4 Atk / 188 Def / 68 SpD / 4 Spe', nature: 'Impish', moves: ['Fake Out', 'Flare Blitz', 'Knock Off', 'Parting Shot'] },
    { species: 'Amoonguss', item: 'Rocky Helmet', ability: 'Regenerator', level: 50, teraType: 'Water', evs: '236 HP / 156 Def / 116 SpD', ivs: '0 Atk / 0 Spe', nature: 'Relaxed', moves: ['Spore', 'Rage Powder', 'Pollen Puff', 'Protect'] },
    { species: 'Flutter Mane', item: 'Booster Energy', ability: 'Protosynthesis', level: 50, teraType: 'Fairy', evs: '116 HP / 132 Def / 116 SpA / 4 SpD / 140 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Moonblast', 'Icy Wind', 'Shadow Ball', 'Protect'] },
    { species: 'Urshifu-Rapid-Strike', item: 'Choice Scarf', ability: 'Unseen Fist', level: 50, teraType: 'Water', evs: '4 HP / 252 Atk / 252 Spe', nature: 'Adamant', moves: ['Surging Strikes', 'Close Combat', 'Aqua Jet', 'U-turn'] },
    { species: 'Rillaboom', item: 'Assault Vest', ability: 'Grassy Surge', level: 50, teraType: 'Fire', evs: '252 HP / 116 Atk / 4 Def / 60 SpD / 76 Spe', nature: 'Adamant', moves: ['Fake Out', 'Grassy Glide', 'Wood Hammer', 'U-turn'] },
    { species: 'Kyogre', item: 'Mystic Water', ability: 'Drizzle', level: 50, teraType: 'Grass', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Modest', moves: ['Water Spout', 'Origin Pulse', 'Ice Beam', 'Protect'] },
  ];
  const rivalBlocks: ShowdownSetBlock[] = [
    { species: 'Whimsicott', item: 'Covert Cloak', ability: 'Prankster', level: 50, teraType: 'Dark', evs: '252 HP / 4 Def / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Tailwind', 'Moonblast', 'Encore', 'Light Screen'] },
    { species: 'Miraidon', item: 'Choice Specs', ability: 'Hadron Engine', level: 50, teraType: 'Fairy', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Electro Drift', 'Draco Meteor', 'Dazzling Gleam', 'Volt Switch'] },
    { species: 'Iron Hands', item: 'Assault Vest', ability: 'Quark Drive', level: 50, teraType: 'Bug', evs: '76 HP / 180 Atk / 4 Def / 244 SpD / 4 Spe', nature: 'Adamant', moves: ['Fake Out', 'Drain Punch', 'Wild Charge', 'Heavy Slam'] },
    { species: 'Farigiraf', item: 'Electric Seed', ability: 'Armor Tail', level: 50, teraType: 'Water', evs: '252 HP / 164 Def / 92 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Psychic', 'Foul Play', 'Trick Room', 'Helping Hand'] },
    { species: 'Ogerpon-Hearthflame', item: 'Hearthflame Mask', ability: 'Mold Breaker', level: 50, teraType: 'Fire', evs: '188 HP / 76 Atk / 52 Def / 4 SpD / 188 Spe', nature: 'Jolly', moves: ['Ivy Cudgel', 'Wood Hammer', 'Follow Me', 'Spiky Shield'] },
    { species: 'Urshifu', item: 'Focus Sash', ability: 'Unseen Fist', level: 50, teraType: 'Dark', evs: '4 HP / 252 Atk / 252 Spe', nature: 'Jolly', moves: ['Wicked Blow', 'Close Combat', 'Sucker Punch', 'Detect'] },
  ];

  return {
    chapterId: 'creator-wolfe-vgc',
    format: 'doubles',
    formatId: 'gen9vgc2024regg',
    formatLabel: 'VGC Dobles Nv. 50 · Tributo Wolfe Glick',
    playerName: 'Campeón Mundial (Wolfe)',
    playerCharId: 'prince',
    rivalName: 'Finalista Mundial VGC',
    rivalTitle: 'Archivo Competitivo · Dobles Reg G',
    rivalCharId: 'solar_strategist',
    arenaTheme: 'vgc-worlds-stage',
    playerTeamSummary: 'Núcleo Wolfe: Incineroar + Amoonguss + Flutter Mane + Urshifu-R + Rillaboom + Kyogre',
    rivalTeamSummary: 'Miraidon Specs + Whimsicott Tailwind + Iron Hands + Ogerpon-Hearthflame',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 6,
      totalSlots: 6,
      intelLabel: 'VGC Open Teamsheet · Bring 6 Pick 4',
      intelNote:
        'Cicla Intimidate + Fake Out + Regenerator y controla el clima/terreno para cerrar con Water Spout de Kyogre.',
      levelCap: 50,
      hasBossAce: true,
      bossAceWarning: 'Miraidon Choice Specs en Campo Eléctrico castiga cualquier switch predecible.',
    },
    scriptedEnemyRules: [],
    traces: [],
    flags,
  };
}

/* ---------- Pokétopia Battle Frontier (PBR Coliseums) ---------- */
const STARGAZER_CUP_INK = `-> inicio

=== inicio ===
Las luces del Coliseo Stargazer iluminan el Atlántico flotante. El público de Pokétopia ruge mientras los hologramas anuncian el torneo back-to-back. # bg: vgc-worlds-stage # speaker: Narrador # char: prince # side: left # pokemon: none # mood: confident
«Bienvenido a la Copa Stargazer, Alteza. Dos combates seguidos con curación completa entre rondas... y si pasas la semifinal, te espero yo en la cumbre.» # bg: vgc-worlds-stage # speaker: Vespera # char: champion # side: right # pokemon: rayquaza # mood: confident
# START_BATTLE: stargazer_semi --persist=false
La multitud estalla tras tu victoria en semifinales. El equipo médico de Pokétopia restaura a tus seis Pokémon al 100% mientras la plataforma central asciende hacia el cielo nocturno. # bg: vgc-worlds-stage # speaker: Narrador # char: prince # side: left # pokemon: none # mood: confident
«Sabía que llegarías aquí, cariño. Ahora muéstrale a toda Pokétopia de qué está hecha la nueva generación.» # bg: vgc-worlds-stage # speaker: Vespera # char: champion # side: right # pokemon: rayquaza # mood: smug
-> END
`;

export function buildPoketopiaAndCreatorChapters(): ChapterDefinition[] {
  const defaultP1: ShowdownSetBlock[] = [
    { species: 'Arcanine', item: 'Sitrus Berry', ability: 'Intimidate', level: 100, teraType: 'Water', evs: '244 HP / 4 Atk / 108 Def / 4 SpA / 116 SpD / 32 Spe', nature: 'Careful', moves: ['Flare Blitz', 'Snarl', 'Will-O-Wisp', 'Protect'] },
    { species: 'Gardevoir', item: 'Gardevoirite', ability: 'Trace', level: 100, teraType: 'Fairy', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Hyper Voice', 'Psyshock', 'Icy Wind', 'Protect'] },
    { species: 'Corviknight', item: 'Leftovers', ability: 'Mirror Armor', level: 100, teraType: 'Dragon', evs: '252 HP / 168 Def / 88 SpD', nature: 'Impish', moves: ['Brave Bird', 'Body Press', 'Tailwind', 'Roost'] },
    { species: 'Rotom-Wash', item: 'Safety Goggles', ability: 'Levitate', level: 100, teraType: 'Steel', evs: '252 HP / 136 Def / 120 SpD', ivs: '0 Atk', nature: 'Calm', moves: ['Hydro Pump', 'Volt Switch', 'Will-O-Wisp', 'Protect'] },
    { species: 'Milotic', item: 'Leftovers', ability: 'Competitive', level: 100, teraType: 'Grass', evs: '252 HP / 164 Def / 92 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Scald', 'Icy Wind', 'Recover', 'Protect'] },
    { species: 'Lucario', item: 'Focus Sash', ability: 'Inner Focus', level: 100, teraType: 'Fighting', evs: '4 HP / 252 Atk / 252 Spe', nature: 'Jolly', moves: ['Close Combat', 'Meteor Mash', 'Bullet Punch', 'Protect'] },
  ];

  const stargazerFinalRival: ShowdownSetBlock[] = [
    { species: 'Rayquaza', item: 'Life Orb', ability: 'Air Lock', level: 108, teraType: 'Normal', evs: '252 Atk / 4 SpA / 252 Spe', nature: 'Naive', moves: ['Dragon Ascent', 'Extreme Speed', 'Draco Meteor', 'Protect'] },
    { species: 'Garchomp', item: 'Groundium Z', ability: 'Rough Skin', level: 104, teraType: 'Ground', evs: '252 Atk / 4 Def / 252 Spe', nature: 'Jolly', moves: ['Earthquake', 'Scale Shot', 'Fire Fang', 'Protect'] },
    { species: 'Kingambit', item: 'Black Glasses', ability: 'Supreme Overlord', level: 104, teraType: 'Flying', evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Kowtow Cleave', 'Iron Head', 'Sucker Punch', 'Protect'] },
    { species: 'Milotic', item: 'Sitrus Berry', ability: 'Competitive', level: 102, teraType: 'Fairy', evs: '252 HP / 164 Def / 92 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Scald', 'Ice Beam', 'Recover', 'Protect'] },
    { species: 'Togekiss', item: 'Safety Goggles', ability: 'Serene Grace', level: 102, teraType: 'Steel', evs: '252 HP / 196 Def / 60 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Follow Me', 'Air Slash', 'Dazzling Gleam', 'Tailwind'] },
    { species: 'Lucario', item: 'Lucarionite', ability: 'Inner Focus', level: 105, teraType: 'Fighting', evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Close Combat', 'Meteor Mash', 'Bullet Punch', 'Protect'] },
  ];

  const neonRivalPool: ShowdownSetBlock[] = [
    { species: 'Dragapult', item: 'Choice Specs', ability: 'Infiltrator', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Shadow Ball', 'Draco Meteor', 'Flamethrower', 'U-turn'] },
    { species: 'Gholdengo', item: 'Life Orb', ability: 'Good as Gold', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Make It Rain', 'Shadow Ball', 'Thunderbolt', 'Protect'] },
    { species: 'Incineroar', item: 'Sitrus Berry', ability: 'Intimidate', level: 100, evs: '252 HP / 116 Def / 140 SpD', nature: 'Careful', moves: ['Fake Out', 'Flare Blitz', 'Knock Off', 'Parting Shot'] },
    { species: 'Weavile', item: 'Focus Sash', ability: 'Pressure', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Triple Axel', 'Knock Off', 'Ice Shard', 'Protect'] },
    { species: 'Volcarona', item: 'Heavy-Duty Boots', ability: 'Flame Body', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Heat Wave', 'Bug Buzz', 'Quiver Dance', 'Protect'] },
    { species: 'Swampert', item: 'Leftovers', ability: 'Torrent', level: 100, evs: '252 HP / 252 Atk / 4 Def', nature: 'Adamant', moves: ['Waterfall', 'Earthquake', 'Ice Punch', 'Protect'] },
  ];

  return [
    // 1. Pokétopia — Copa Stargazer (Back-to-Back with healBetweenFights -> Vespera)
    {
      id: 'poketopia-stargazer-cup',
      category: 'challenges',
      number: 'POKÉTOPIA · PBR 01',
      title: 'Copa Stargazer (Torneo Back-to-Back → Vespera)',
      subtitle: 'Pokétopia · Curación completa entre rondas + Gran Final vs Vespera',
      tag: 'POKÉTOPIA · STARGAZER',
      format: 'doubles',
      formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
      formatLabel: 'Dobles NatDex · Torneo Back-to-Back',
      difficulty: 'Extremo (PBR)',
      description:
        'Dos combates seguidos en el estadio flotante de Pokétopia con curación automática entre rondas, culminando ante Vespera y su Mega-Rayquaza.',
      accentColor: 'purple',
      teamMode: 'campaign',
      teamEditPolicy: 'editable',
      healBetweenFights: true,
      bgmTrack: 'poketopia_stargazer.mp3',
      showcaseSprite: { mode: 'boss', species: 'Rayquaza-Mega' },
      featuredPokemon: ['Rayquaza', 'Lucario', 'Garchomp', 'Kingambit'],
      rivalPreview: 'Vespera (Campeona de Pokétopia)',
      rivalProfile: {
        name: 'Vespera',
        title: 'Campeona Invicta de Pokétopia',
        bio: 'Dueña absoluta del Coliseo Stargazer. Combina Mega Evolución, Movimiento Z y Teracristalización en un mismo escuadrón.',
        tacticalInsight: 'Rompe sus pantallas/redirección de Togekiss antes de que Mega-Rayquaza tome velocidad.',
        archetypeTag: 'Pokétopia · Gran Final',
      },
      inkSource: STARGAZER_CUP_INK,
      resolveStageBattleConfig: (_battleId, flags) => ({
        chapterId: 'poketopia-stargazer-semi',
        format: 'doubles',
        formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
        formatLabel: 'Copa Stargazer · Semifinal',
        playerName: 'Príncipe Heredero',
        playerCharId: 'prince',
        rivalName: 'Croupier de Stargazer',
        rivalTitle: 'Semifinalista de Pokétopia',
        rivalCharId: 'poketopia_croupier',
        arenaTheme: 'vgc-worlds-stage',
        playerTeamSummary: 'Tu Escuadrón de Campaña',
        rivalTeamSummary: 'Selección Élite de Pokétopia',
        playerShowdownPaste: buildShowdownPaste(defaultP1),
        rivalShowdownPaste: buildShowdownPaste(neonRivalPool),
        rivalIntel: {
          visibleSpeciesCount: 3,
          totalSlots: 6,
          intelLabel: 'Semifinal Stargazer · Curación al ganar',
          intelNote: 'Al ganar esta ronda tu equipo se curará al 100% antes de enfrentar a Vespera.',
          levelCap: 100,
          hasBossAce: false,
        },
        scriptedEnemyRules: [],
        traces: [],
        flags,
      }),
      resolveBattleConfig: (flags) => ({
        chapterId: 'poketopia-stargazer-cup',
        format: 'doubles',
        formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
        formatLabel: 'Copa Stargazer · Gran Final vs Vespera',
        playerName: 'Príncipe Heredero',
        playerCharId: 'prince',
        rivalName: 'Vespera',
        rivalTitle: 'Campeona Invicta de Pokétopia',
        rivalCharId: 'champion',
        arenaTheme: 'vgc-worlds-stage',
        playerTeamSummary: 'Tu Escuadrón de Campaña (Curado al 100%)',
        rivalTeamSummary: 'Vespera: Mega-Rayquaza, Garchomp Groundium Z, Kingambit Tera Flying, Mega-Lucario',
        playerShowdownPaste: buildShowdownPaste(defaultP1),
        rivalShowdownPaste: buildShowdownPaste(stargazerFinalRival),
        rivalIntel: {
          visibleSpeciesCount: 3,
          totalSlots: 6,
          intelLabel: 'Gran Final Stargazer · Megas + Z + Tera',
          intelNote: 'Vespera domina las 3 mecánicas regionales en el mismo equipo.',
          levelCap: 108,
          hasBossAce: true,
          bossAceWarning: 'Rayquaza-Mega (Dragon Ascent + Extreme Speed) lidera el cierre.',
        },
        scriptedEnemyRules: [],
        traces: [],
        flags,
      }),
      getEpilogue: (won) => ({
        headline: won ? '¡Campeón de la Copa Stargazer!' : 'Derrota bajo las luces de Pokétopia',
        subheadline: won ? 'Vespera aplaude de pie ante todo el Coliseo Stargazer' : 'Vespera mantuvo su corona invicta',
        badgeText: won ? 'CAMPEÓN · POKÉTOPIA' : 'SEMIFINALISTA',
        paragraphs: [
          won
            ? '«Lo lograste, Alteza... me obligaste a usar todo lo que tenía y todavía te quedaste de pie.»'
            : '«Nada mal, cariño. Ajusta tu equipo y vuelve a subir a la plataforma cuando quieras revancha.»',
        ],
      }),
    },

    // 2. Pokétopia — Coliseo Neón (Ruleta de Dardos 3v3)
    {
      id: 'poketopia-neon-roulette',
      category: 'challenges',
      number: 'POKÉTOPIA · PBR 02',
      title: 'Coliseo Neón · Ruleta de Dardos 3v3',
      subtitle: 'Mezcla 6+6 Pokémon en una ruleta y reparte 3 al azar por lado',
      tag: 'POKÉTOPIA · RULETA 3v3',
      format: 'doubles',
      formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
      formatLabel: 'Dobles 3v3 · Ruleta Neón (Pool 12)',
      difficulty: 'Táctico (PBR)',
      description:
        'Inspirado en el Coliseo Neón de Battle Revolution: los 6 Pokémon de cada entrenador entran a la ruleta y recibes 3 al azar para improvisar sinergias.',
      accentColor: 'cyan',
      teamMode: 'locked',
      teamEditPolicy: 'fixed',
      bgmTrack: 'poketopia_neon.mp3',
      showcaseSprite: { mode: 'boss', species: 'Dragapult' },
      featuredPokemon: ['Dragapult', 'Gholdengo', 'Incineroar', 'Volcarona'],
      rivalPreview: 'Croupier de Neón',
      rivalProfile: {
        name: 'Croupier de Neón',
        title: 'Anfitrión de la Ruleta de Pokétopia',
        bio: 'Mezcla los equipos de ambos lados en una ruleta luminosa para demostrar quién entiende realmente a cualquier Pokémon.',
        tacticalInsight: 'Lee tus 3 Pokémon asignados en el Turno 1: puede que te haya tocado el ace del rival.',
        archetypeTag: 'Pokétopia · Ruleta',
      },
      inkSource: `-> inicio\n=== inicio ===\nLa ruleta gigante del Coliseo Neón gira a toda velocidad mezclando doce Poké Balls en el aire. # bg: vgc-worlds-stage # speaker: Croupier de Neón # char: poketopia_croupier # side: right # pokemon: none # mood: smug\n«¡Que giren los dardos! Tres para ti, tres para mí... a ver qué haces con mis propios Pokémon, Alteza.» # bg: vgc-worlds-stage # speaker: Croupier de Neón # char: poketopia_croupier # side: right # pokemon: none # mood: confident\n-> END\n`,
      resolveBattleConfig: (flags) => {
        const spun = spinNeonRouletteTeams(
          buildShowdownPaste(defaultP1),
          buildShowdownPaste(neonRivalPool)
        );
        return {
          chapterId: 'poketopia-neon-roulette',
          format: 'doubles',
          formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
          formatLabel: 'Coliseo Neón · Ruleta 3v3',
          playerName: 'Príncipe Heredero',
          playerCharId: 'prince',
          rivalName: 'Croupier de Neón',
          rivalTitle: 'Ruleta de Dardos · Pool 6+6',
          rivalCharId: 'poketopia_croupier',
          arenaTheme: 'vgc-worlds-stage',
          playerTeamSummary: `Ruleta P1: ${spun.p1Species.join(', ')}`,
          rivalTeamSummary: `Ruleta Rival: ${spun.p2Species.join(', ')}`,
          playerShowdownPaste: spun.p1RoulettePaste,
          rivalShowdownPaste: spun.p2RoulettePaste,
          rivalIntel: {
            visibleSpeciesCount: 3,
            totalSlots: 3,
            intelLabel: 'Ruleta Neón 3v3 · Pool Mezclado',
            intelNote: `La ruleta repartió [${spun.p1Species.join(', ')}] para ti contra [${spun.p2Species.join(', ')}].`,
            levelCap: 100,
            hasBossAce: false,
          },
          scriptedEnemyRules: [],
          traces: [],
          flags,
        };
      },
      getEpilogue: (won) => ({
        headline: won ? '¡Jackpot en el Coliseo Neón!' : 'La ruleta se cobró la apuesta',
        subheadline: won ? 'Dominaste el caos de la ruleta 3v3' : 'Vuelve a girar la ruleta',
        badgeText: won ? 'JACKPOT · NEÓN' : 'REINTENTAR',
        paragraphs: [
          won
            ? 'Incluso con un equipo sorteado al azar, tu lectura táctica arrasó con la mesa.'
            : 'Cada giro entrega una combinación distinta. Inténtalo de nuevo y adapta tus jugadas.',
        ],
      }),
    },

    // 3. Pokétopia — Coliseo Magma / Cascada (Inverse Mod)
    {
      id: 'poketopia-magma-inverse',
      category: 'challenges',
      number: 'POKÉTOPIA · PBR 03',
      title: 'Coliseo Magma · Batalla Inversa (Inverse Mod)',
      subtitle: 'Todas las efectividades e inmunidades de tipo están invertidas',
      tag: 'POKÉTOPIA · INVERSE MOD',
      format: 'doubles',
      formatId: 'gen9doublescustomgame@@@NatDex Mod, Inverse Mod' as ChapterDefinition['formatId'],
      formatLabel: 'Dobles NatDex · Inverse Battle',
      difficulty: 'Cerebral (PBR)',
      description:
        'En el Coliseo Magma las resistencias se vuelven debilidades y las inmunidades pegan ×2. Normal, Hielo y Bicho dominan la arena.',
      accentColor: 'rose',
      teamMode: 'campaign',
      teamEditPolicy: 'editable',
      bgmTrack: 'poketopia_magma.mp3',
      showcaseSprite: { mode: 'boss', species: 'Ursaluna' },
      featuredPokemon: ['Ursaluna', 'Avalugg', 'Volcarona', 'Porygon2'],
      rivalPreview: 'Maestro del Coliseo Magma',
      rivalProfile: {
        name: 'Maestro del Coliseo Magma',
        title: 'Especialista en Leyes Invertidas',
        bio: 'Aprovecha la inversión de tipos para transformar a Normal y Hielo en amenazas imparables.',
        tacticalInsight: 'Recuerda: Fantasma NO es inmune a Normal aquí (¡le pega ×2!), y Acero es débil a casi todo.',
        archetypeTag: 'Pokétopia · Inverso',
      },
      inkSource: `-> inicio\n=== inicio ===\nEl magma bajo la arena invierte los campos magnéticos del estadio. En el Coliseo Magma, las leyes elementales funcionan exactamente al revés. # bg: underground-ring # speaker: Narrador # char: prince # side: left # pokemon: none # mood: tense\n«Lo que normalmente resistes ahora te parte en dos. Bienvenido al modo Inverso.» # bg: underground-ring # speaker: Maestro del Coliseo Magma # char: solar_strategist # side: right # pokemon: ursaluna # mood: smug\n-> END\n`,
      resolveBattleConfig: (flags) => ({
        chapterId: 'poketopia-magma-inverse',
        format: 'doubles',
        formatId: 'gen9doublescustomgame@@@NatDex Mod, Inverse Mod' as ResolvedBattleConfig['formatId'],
        formatLabel: 'Coliseo Magma · Inverse Mod',
        playerName: 'Príncipe Heredero',
        playerCharId: 'prince',
        rivalName: 'Maestro del Coliseo Magma',
        rivalTitle: 'Batalla Inversa (Inverse Mod)',
        rivalCharId: 'solar_strategist',
        arenaTheme: 'underground-ring',
        playerTeamSummary: 'Tu Escuadrón (¡Cuidado con Acero!)',
        rivalTeamSummary: 'Ursaluna, Porygon2, Avalugg, Volcarona, Snorlax, Regieleki',
        playerShowdownPaste: buildShowdownPaste(defaultP1),
        rivalShowdownPaste: buildShowdownPaste([
          { species: 'Ursaluna', item: 'Flame Orb', ability: 'Guts', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Facade', 'Headlong Rush', 'Ice Punch', 'Protect'] },
          { species: 'Porygon2', item: 'Eviolite', ability: 'Download', level: 100, evs: '252 HP / 164 Def / 92 SpD', nature: 'Quiet', moves: ['Tri Attack', 'Ice Beam', 'Trick Room', 'Recover'] },
          { species: 'Avalugg', item: 'Heavy-Duty Boots', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Def / 4 Atk', nature: 'Impish', moves: ['Avalanche', 'Body Press', 'Recover', 'Protect'] },
          { species: 'Volcarona', item: 'Charti Berry', ability: 'Flame Body', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Bug Buzz', 'Heat Wave', 'Giga Drain', 'Protect'] },
          { species: 'Regieleki', item: 'Choice Specs', ability: 'Transistor', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Electroweb', 'Thunderbolt', 'Volt Switch', 'Hyper Beam'] },
          { species: 'Snorlax', item: 'Leftovers', ability: 'Thick Fat', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Body Slam', 'Crunch', 'Heavy Slam', 'Protect'] },
        ]),
        rivalIntel: {
          visibleSpeciesCount: 3,
          totalSlots: 6,
          intelLabel: 'Inverse Mod · Tipos Invertidos',
          intelNote: 'Inmunidades y resistencias se invierten (×0 → ×2, ×0.5 → ×2, ×2 → ×0.5).',
          levelCap: 100,
          hasBossAce: true,
          bossAceWarning: 'Ursaluna Facade y Regieleki Electroweb golpean ×2 a sus antiguos counters.',
        },
        scriptedEnemyRules: [],
        traces: [],
        flags,
      }),
      getEpilogue: (won) => ({
        headline: won ? '¡Coliseo Magma Conquistado!' : 'Derrotado por la Inversión',
        subheadline: won ? 'Tu cerebro sobrevivió al Inverse Mod' : 'Revisa la tabla invertida',
        badgeText: won ? 'INVERSO · SUPERADO' : 'REINTENTAR',
        paragraphs: [
          won
            ? 'Dominaste la tabla invertida sin regalar turnos por memoria muscular.'
            : 'En Inverse Mod los tipos defensivos clásicos como Acero sufren muchísimo. ¡Reajusta tu equipo!',
        ],
      }),
    },

    // 4. Reto Creador 1: Orre Colosseum Sin GBA (Magpie Labs)
    {
      id: 'creator-orre-magpie',
      category: 'archive',
      number: 'RETO CREADOR · 01',
      title: 'Orre Colosseum Sin GBA (Run de Magpie Labs)',
      subtitle: 'Pokémon XD Gen 3 Dobles · Sin EVs, sin transferencias GBA, sin curación',
      tag: 'CREADOR · MAGPIE LABS',
      format: 'doubles',
      formatId: 'gen3doublesou' as ChapterDefinition['formatId'],
      formatLabel: 'Gen 3 Dobles · Bring 6 Pick 4',
      difficulty: 'Difícil (Speedrun)',
      description:
        'Revive el legendario reto de Magpie Labs en Switch 2: superar el Orre Colosseum con 6 Pokémon cherrypickeados sin GBA (Snorlax Self-Destruct, Salamence, Tauros Choice Band, Marowak, Lapras, Zapdos).',
      accentColor: 'amber',
      teamMode: 'challenge',
      teamEditPolicy: 'fixed',
      bgmTrack: 'orre_colosseum.mp3',
      showcaseSprite: { mode: 'boss', species: 'Snorlax' },
      featuredPokemon: ['Snorlax', 'Salamence', 'Tauros', 'Zapdos'],
      rivalPreview: 'Maestro del Coliseo Orre',
      rivalProfile: {
        name: 'Maestro del Coliseo Orre',
        title: 'Final de Pokémon XD · Gen 3 Dobles',
        bio: 'Usa las peores estrategias de la IA de Orre: Spore, Bright Powder, Endure+Reversal y Protect+Explosion.',
        tacticalInsight: 'Coordina Self-Destruct de Snorlax con Protect del compañero y cuida el Choice Band de Tauros.',
        archetypeTag: 'Reto de Creador · Magpie Labs',
      },
      inkSource: `-> inicio\n=== inicio ===\nArchivo de Retos de la Comunidad: Orre Colosseum (Versión aislada sin transferencia GBA). # bg: underground-ring # speaker: Narrador # char: prince # side: left # pokemon: snorlax # mood: serious\nSin crianza, sin EVs perfectos y sin objetos curativos. Solo lectura de Team Preview, Self-Destruct de Snorlax y nervios de acero. # bg: underground-ring # speaker: Narrador # char: colossus_keeper # side: right # pokemon: metagross # mood: tense\n-> END\n`,
      resolveBattleConfig: (flags) => resolveMagpieOrreBattle(flags, 'kaizo'),
      getEpilogue: (won) => ({
        headline: won ? '¡Orre Colosseum 100% Sin GBA!' : 'Derrotado en el Orre Colosseum',
        subheadline: won ? 'Hazaña al nivel de Magpie Labs completada' : 'Las animaciones de XD no perdonan',
        badgeText: won ? 'ORRE · COMPLETADO' : 'REINTENTAR',
        paragraphs: [
          won
            ? 'Superaste el endgame más infame de Gen 3 Dobles sin un solo Pokémon transferido de GBA.'
            : 'Protege a tu compañero cuando Snorlax explote y no te dejes dormir por Breloom.',
        ],
      }),
    },

    // 5. Reto Creador 2: May en Ruta 110 (Speedrun Killer)
    {
      id: 'creator-may-route110',
      category: 'archive',
      number: 'RETO CREADOR · 02',
      title: 'May en Ruta 110 ("La Speedrun Killer")',
      subtitle: 'El infame muro de Hoenn · Baby: Deoxys · Diablo: SUPER MAY',
      tag: 'SPEEDRUN KILLER',
      format: 'singles',
      formatId: CAMPAIGN_SINGLES_FORMAT_ID,
      formatLabel: 'Singles · Simulador Ruta 110',
      difficulty: 'Escalable (Baby→Diablo)',
      description:
        'Un solo mal turno contra el Grovyle de Ruta 110 ha arruinado miles de récords mundiales. Enfréntalo en Normal, Difícil (Speedrunner) o Diablo (Super May).',
      accentColor: 'emerald',
      teamMode: 'locked',
      teamEditPolicy: 'fixed',
      bgmTrack: 'hoenn_rival.mp3',
      showcaseSprite: { mode: 'boss', species: 'Grovyle' },
      featuredPokemon: ['Grovyle', 'Marshtomp', 'Wailmer', 'Slugma'],
      rivalPreview: 'Rival de Ruta 110',
      rivalProfile: {
        name: 'Rival de Ruta 110',
        title: 'La Asesina de Speedruns de Hoenn',
        bio: 'Espera bajo la ciclovía con Wailmer, Slugma y un Grovyle con Leaf Blade listo para destruir cualquier run de Marshtomp.',
        tacticalInsight: 'Maneja el rango de Overgrow y no regales turnos dormido contra Slugma.',
        archetypeTag: 'Reto Speedrun · Hoenn',
      },
      inkSource: `-> inicio\n=== inicio ===\nCiclovía de la Ruta 110. El cronómetro del speedrun marca 42:18... y una sombra bloquea el camino entre la hierba alta. # bg: sunlit-courtyard # speaker: Narrador # char: prince # side: left # pokemon: marshtomp # mood: tense\n«¿Vas con prisa? Qué pena... mi Grovyle acaba de aprender Hoja Aguda.» # bg: sunlit-courtyard # speaker: Rival de Ruta 110 # char: court_duelist # side: right # pokemon: grovyle # mood: smug\n-> END\n`,
      resolveBattleConfig: (flags) => resolveMayRoute110Battle(flags, 'kaizo'),
      getEpilogue: (won) => ({
        headline: won ? '¡Split en Verde! Sobreviviste a Ruta 110' : 'RESET — Ruta 110 cobró otra víctima',
        subheadline: won ? 'El World Record sigue vivo' : 'Grovyle terminó el intento',
        badgeText: won ? 'GOLD SPLIT · RUTA 110' : 'RUN MUERTA',
        paragraphs: [
          won
            ? 'Pasaste el filtro más temido de los speedruns de Hoenn sin reiniciar.'
            : 'Prueba en Baby Mode si solo quieres derretirla con Deoxys por venganza terapéutica.',
        ],
      }),
    },

    // 6. Reto Creador 3: Campeón Mundial VGC — Tributo Wolfe Glick
    {
      id: 'creator-wolfe-vgc',
      category: 'archive',
      number: 'RETO CREADOR · 03',
      title: 'Campeón Mundial VGC · Tributo Wolfe Glick',
      subtitle: 'Dobles VGC Reg G Nv. 50 · Intimidate, Redirección y Control de Clima',
      tag: 'CREADOR · WOLFE VGC',
      format: 'doubles',
      formatId: 'gen9vgc2024regg',
      formatLabel: 'VGC 2024 Reg G · Bring 6 Pick 4',
      difficulty: 'Mundial VGC',
      description:
        'Pilotea el clásico núcleo de control de Wolfe Glick (Incineroar, Amoonguss, Flutter Mane, Urshifu-R, Rillaboom, Kyogre) en una final mundial de VGC.',
      accentColor: 'blue',
      teamMode: 'locked',
      teamEditPolicy: 'fixed',
      bgmTrack: 'vgc_worlds.mp3',
      showcaseSprite: { mode: 'player-ace', species: 'Incineroar' },
      featuredPokemon: ['Incineroar', 'Amoonguss', 'Kyogre', 'Flutter Mane'],
      rivalPreview: 'Finalista Mundial VGC',
      rivalProfile: {
        name: 'Finalista Mundial VGC',
        title: 'Escenario Mundial · Reg G',
        bio: 'Presión brutal de Miraidon + Whimsicott + Ogerpon-Hearthflame que castiga cada posicionamiento impreciso.',
        tacticalInsight: 'Rota Incineroar y Rillaboom para robar el Campo Eléctrico y abrir paso a Kyogre.',
        archetypeTag: 'Reto de Creador · VGC Worlds',
      },
      inkSource: `-> inicio\n=== inicio ===\nEscenario Principal del Mundial VGC. En tu bandeja descansa el núcleo más icónico del campeón mundial: Incineroar, Amoonguss, Rillaboom y Kyogre. # bg: vgc-worlds-stage # speaker: Narrador # char: prince # side: left # pokemon: incineroar # mood: confident\n«El posicionamiento lo es todo en Dobles. Controla el terreno, cicla Intimidación y cierra el endgame con precisión.» # bg: vgc-worlds-stage # speaker: Narrador # char: solar_strategist # side: right # pokemon: miraidon # mood: serious\n-> END\n`,
      resolveBattleConfig: (flags) => resolveWolfeVgcBattle(flags),
      getEpilogue: (won) => ({
        headline: won ? '¡Campeón Mundial VGC!' : 'Subcampeón en el Escenario Mundial',
        subheadline: won ? 'Masterclass de posicionamiento al estilo Wolfe Glick' : 'Miraidon tomó el control del ritmo',
        badgeText: won ? 'WORLDS · CAMPEÓN' : 'REINTENTAR',
        paragraphs: [
          won
            ? 'Cada Fake Out, Parting Shot y cambio de terreno encajó como relojería suiza.'
            : 'Usa a Rillaboom para quitar el Campo Eléctrico de Miraidon antes de exponer a Kyogre.',
        ],
      }),
    },
  ];
}
