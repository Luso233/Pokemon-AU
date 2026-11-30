import {
  CAMPAIGN_DOUBLES_FORMAT_ID,
  CAMPAIGN_SINGLES_FORMAT_ID,
  type ChapterDefinition,
  type ResolvedBattleConfig,
  type StoryFlags,
} from '../types/game';
import { buildShowdownPaste, type ShowdownSetBlock } from './teamBuilderTree';

/* ============================================================================
 * RUTA DEL EXILIO: LAS 10 CACERÍAS DE ULTRAENTES (Apéndice Negro — Bloque 3)
 *   Europa por tierra (Stakataka, Xurkitree) → África/Índico (Pheromosa, Nihilego)
 *   → Asia/Oceanía (Naganadel, Kartana, Celesteela, Buzzwole)
 *   → Américas/Atlántico (Guzzlord Shadow Raid, Blacephalon)
 * ============================================================================ */

function defaultExilePlayerTeam(): ShowdownSetBlock[] {
  return [
    {
      species: 'Arcanine',
      item: 'Sitrus Berry',
      ability: 'Intimidate',
      level: 100,
      teraType: 'Water',
      evs: '244 HP / 4 Atk / 108 Def / 4 SpA / 116 SpD / 32 Spe',
      nature: 'Careful',
      moves: ['Flare Blitz', 'Snarl', 'Will-O-Wisp', 'Protect'],
    },
    {
      species: 'Gardevoir',
      item: 'Gardevoirite',
      ability: 'Trace',
      level: 100,
      teraType: 'Fairy',
      evs: '4 HP / 252 SpA / 252 Spe',
      ivs: '0 Atk',
      nature: 'Timid',
      moves: ['Hyper Voice', 'Psyshock', 'Trick Room', 'Protect'],
    },
    {
      species: 'Corviknight',
      item: 'Leftovers',
      ability: 'Mirror Armor',
      level: 100,
      teraType: 'Dragon',
      evs: '252 HP / 168 Def / 88 SpD',
      nature: 'Impish',
      moves: ['Brave Bird', 'Body Press', 'Tailwind', 'Roost'],
    },
    {
      species: 'Rotom-Wash',
      item: 'Safety Goggles',
      ability: 'Levitate',
      level: 100,
      teraType: 'Steel',
      evs: '252 HP / 136 Def / 120 SpD',
      ivs: '0 Atk',
      nature: 'Calm',
      moves: ['Hydro Pump', 'Volt Switch', 'Will-O-Wisp', 'Protect'],
    },
    {
      species: 'Milotic',
      item: 'Leftovers',
      ability: 'Competitive',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 164 Def / 92 SpD',
      ivs: '0 Atk',
      nature: 'Bold',
      moves: ['Scald', 'Icy Wind', 'Recover', 'Protect'],
    },
    {
      species: 'Lucario',
      item: 'Focus Sash',
      ability: 'Inner Focus',
      level: 100,
      teraType: 'Fighting',
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Close Combat', 'Bullet Punch', 'Extreme Speed', 'Protect'],
    },
  ];
}

function makeUbInk(
  code: string,
  species: string,
  region: string,
  introLine: string,
  gimmickLine: string
): string {
  return `-> inicio

=== inicio ===
Tu Aura pulsa con violencia en ${region}. El cielo se agrieta como vidrio negro y deja escapar un zumbido que no pertenece a este mundo. # bg: titan-sanctum # speaker: Narrador # char: prince # side: left # pokemon: ${species.toLowerCase()} # mood: tense
«${code} — ${species}.» ${introLine} # bg: titan-sanctum # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: ${species.toLowerCase()} # mood: serious
${gimmickLine} # bg: titan-sanctum # speaker: Narrador # char: prince # side: left # pokemon: ${species.toLowerCase()} # mood: tense
-> END
`;
}

export interface UltraBeastHuntSpec {
  id: string;
  order: number;
  code: string;
  species: string;
  title: string;
  regionLabel: string;
  format: 'singles' | 'doubles';
  formatId: string;
  formatLabel: string;
  introLine: string;
  gimmickLine: string;
  rivalBlocks: ShowdownSetBlock[];
  entourageUnlocks: string[];
  puzzleConditions?: ResolvedBattleConfig['puzzleConditions'];
  shadowSpecies?: string[];
  shadowSkyAtStart?: boolean;
}

export const ULTRA_BEAST_HUNTS: UltraBeastHuntSpec[] = [
  {
    id: 'ub-hunt-01-stakataka',
    order: 1,
    code: 'UB-09 Bloques',
    species: 'Stakataka',
    title: 'UB-09 Stakataka · La Ciudadela Inmóvil',
    regionLabel: 'Frontera de Kalos (Los Pirineos)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Trick Room T0)',
    introLine: 'Bloquea el paso montañoso hacia Paldea como una fortaleza imperial viviente.',
    gimmickLine: 'Anomalía de Brecha: Espacio Raro (Trick Room) activo desde el Turno 0 junto a su séquito de muros.',
    entourageUnlocks: ['Stakataka', 'Shuckle', 'Forretress', 'Bastiodon', 'Aggron', 'Garganacl'],
    puzzleConditions: {
      trickRoom: true,
      extendedEnvironment: true,
      biomeLabel: '🧱 Brecha UB-09 · Espacio Raro Permanente',
      biomeCounterHint: 'Lleva Pokémon lentos, Taunt/Imprison o revierte el Espacio Raro.',
      bannerLog: '¡La brecha de Stakataka distorsiona el espacio! Espacio Raro permanente.',
    },
    rivalBlocks: [
      { species: 'Stakataka', item: 'Chople Berry', ability: 'Beast Boost', level: 105, teraType: 'Ghost', evs: '252 HP / 252 Atk / 4 SpD', ivs: '0 Spe', nature: 'Lonely', moves: ['Gyro Ball', 'Rock Slide', 'Body Press', 'Protect'] },
      { species: 'Shuckle', item: 'Mental Herb', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Spe', nature: 'Relaxed', moves: ['Guard Split', 'Power Split', 'Infestation', 'Protect'] },
      { species: 'Forretress', item: 'Custap Berry', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Def / 4 Atk', ivs: '0 Spe', nature: 'Relaxed', moves: ['Stealth Rock', 'Spikes', 'Gyro Ball', 'Explosion'] },
      { species: 'Bastiodon', item: 'Leftovers', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Spe', nature: 'Relaxed', moves: ['Wide Guard', 'Body Press', 'Iron Defense', 'Protect'] },
      { species: 'Aggron', item: 'Aggronite', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Atk / 4 SpD', ivs: '0 Spe', nature: 'Brave', moves: ['Heavy Slam', 'Earthquake', 'Rock Slide', 'Protect'] },
      { species: 'Garganacl', item: 'Leftovers', ability: 'Purifying Salt', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Spe', nature: 'Relaxed', moves: ['Salt Cure', 'Recover', 'Wide Guard', 'Protect'] },
    ],
  },
  {
    id: 'ub-hunt-02-xurkitree',
    order: 2,
    code: 'UB-03 Resplandor',
    species: 'Xurkitree',
    title: 'UB-03 Xurkitree · Anomalía del Área Cero',
    regionLabel: 'Paldea (Área Cero)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Campo Eléctrico T0)',
    introLine: 'Perforó el cráter de Paldea y despertó a los Paradox del Futuro con voltaje infinito.',
    gimmickLine: 'Anomalía de Brecha: Campo Eléctrico permanente (Quark Drive y Cola Surf activos gratis desde T0).',
    entourageUnlocks: ['Xurkitree', 'Raichu-Alola', 'Iron Hands', 'Iron Thorns', 'Iron Boulder', 'Iron Valiant'],
    puzzleConditions: {
      terrain: 'electricterrain',
      extendedEnvironment: true,
      biomeLabel: '⚡ Brecha UB-03 · Campo Eléctrico Permanente',
      biomeCounterHint: 'Sobrescribe el terreno (Rillaboom/Indeedee) o trae inmunidades a Eléctrico/Tierra.',
      bannerLog: '¡Xurkitree sobrecarga el Área Cero! Campo Eléctrico permanente (Quark Drive activo).',
    },
    rivalBlocks: [
      { species: 'Xurkitree', item: 'Focus Sash', ability: 'Beast Boost', level: 106, teraType: 'Electric', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Discharge', 'Energy Ball', 'Dazzling Gleam', 'Protect'] },
      { species: 'Raichu-Alola', item: 'Life Orb', ability: 'Surge Surfer', level: 100, evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Rising Voltage', 'Psychic', 'Fake Out', 'Protect'] },
      { species: 'Iron Hands', item: 'Assault Vest', ability: 'Quark Drive', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Fake Out', 'Drain Punch', 'Wild Charge', 'Heavy Slam'] },
      { species: 'Iron Thorns', item: 'Clear Amulet', ability: 'Quark Drive', level: 100, evs: '4 HP / 252 Atk / 252 Spe', nature: 'Jolly', moves: ['Rock Slide', 'Wild Charge', 'Earthquake', 'Protect'] },
      { species: 'Iron Boulder', item: 'Choice Scarf', ability: 'Quark Drive', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Mighty Cleave', 'Close Combat', 'Zen Headbutt', 'Sacred Sword'] },
      { species: 'Iron Valiant', item: 'Focus Sash', ability: 'Quark Drive', level: 100, evs: '4 Atk / 252 SpA / 252 Spe', nature: 'Naive', moves: ['Moonblast', 'Close Combat', 'Wide Guard', 'Protect'] },
    ],
  },
  {
    id: 'ub-hunt-03-pheromosa',
    order: 3,
    code: 'UB-02 Elegancia',
    species: 'Pheromosa',
    title: 'UB-02 Pheromosa · El Escuadrón Waifu',
    regionLabel: 'Miraj / Kemetia (El Canal de Arena)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Escuadrón Waifu)',
    introLine: 'Sus feromonas hipnotizaron a la guardia más elegante de los palacios de Miraj.',
    gimmickLine: 'Ojo táctico: Tsareena (Queenly Majesty) bloquea toda prioridad para proteger a Pheromosa.',
    entourageUnlocks: ['Pheromosa', 'Lopunny', 'Gardevoir', 'Tsareena', 'Lilligant-Hisui', 'Hatterene'],
    rivalBlocks: [
      { species: 'Pheromosa', item: 'Focus Sash', ability: 'Beast Boost', level: 106, teraType: 'Fighting', evs: '252 Atk / 4 SpA / 252 Spe', nature: 'Naive', moves: ['Close Combat', 'Triple Axel', 'U-turn', 'Protect'] },
      { species: 'Tsareena', item: 'Wide Lens', ability: 'Queenly Majesty', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Power Whip', 'Triple Axel', 'Helping Hand', 'Protect'] },
      { species: 'Lopunny', item: 'Lopunnite', ability: 'Limber', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Fake Out', 'Close Combat', 'Return', 'Protect'] },
      { species: 'Gardevoir', item: 'Gardevoirite', ability: 'Trace', level: 100, evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Hyper Voice', 'Psychic', 'Icy Wind', 'Protect'] },
      { species: 'Lilligant-Hisui', item: 'Focus Sash', ability: 'Hustle', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Close Combat', 'Leaf Blade', 'After You', 'Protect'] },
      { species: 'Hatterene', item: 'Life Orb', ability: 'Magic Bounce', level: 100, evs: '252 HP / 252 SpA / 4 SpD', ivs: '0 Atk / 0 Spe', nature: 'Quiet', moves: ['Dazzling Gleam', 'Expanding Force', 'Trick Room', 'Protect'] },
    ],
  },
  {
    id: 'ub-hunt-04-nihilego',
    order: 4,
    code: 'UB-01 Parásito',
    species: 'Nihilego',
    title: 'UB-01 Nihilego · El Huésped de Isla Æos',
    regionLabel: 'Isla Æos (Black Site de la CRU)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (El Huésped)',
    introLine: 'El origen del desastre: experimentos de la CRU con Energía Æos y ADN del Último Ditto.',
    gimmickLine: 'Nihilego parasita y potencia a su huésped berserker (+2 Atk/+2 Def en Turno 0) desde atrás.',
    entourageUnlocks: ['Nihilego', 'Tyranitar', 'Toxapex', 'Clefable', 'Reuniclus', 'Muk-Alola'],
    puzzleConditions: {
      biomeLabel: '🧪 Brecha UB-01 · El Huésped Parasitado',
      biomeCounterHint: 'Elimina primero a Nihilego o apaga el boost del huésped con Haze / Clear Smog / Intimidate.',
      pokemonModifiers: [
        { side: 'p2', slotOrSpecies: 'Tyranitar', boosts: { atk: 2, def: 2 } },
      ],
      bannerLog: '¡Nihilego parasita a Tyranitar! Su huésped entra en estado berserker (+2 Atk / +2 Def).',
    },
    rivalBlocks: [
      { species: 'Tyranitar', item: 'Weakness Policy', ability: 'Sand Stream', level: 105, teraType: 'Flying', evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Rock Slide', 'Crunch', 'Low Kick', 'Protect'] },
      { species: 'Nihilego', item: 'Power Herb', ability: 'Beast Boost', level: 106, teraType: 'Poison', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Meteor Beam', 'Sludge Bomb', 'Venom Drench', 'Protect'] },
      { species: 'Clefable', item: 'Sitrus Berry', ability: 'Friend Guard', level: 100, evs: '252 HP / 164 Def / 92 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Follow Me', 'Heal Pulse', 'Moonblast', 'Protect'] },
      { species: 'Toxapex', item: 'Black Sludge', ability: 'Regenerator', level: 100, evs: '252 HP / 148 Def / 108 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Baneful Bunker', 'Scald', 'Toxic', 'Recover'] },
      { species: 'Reuniclus', item: 'Life Orb', ability: 'Magic Guard', level: 100, evs: '252 HP / 252 SpA / 4 SpD', ivs: '0 Atk', nature: 'Modest', moves: ['Psychic', 'Focus Blast', 'Trick Room', 'Recover'] },
      { species: 'Muk-Alola', item: 'Assault Vest', ability: 'Poison Touch', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Knock Off', 'Poison Jab', 'Drain Punch', 'Shadow Sneak'] },
    ],
  },
  {
    id: 'ub-hunt-05-naganadel',
    order: 5,
    code: 'UB-07 Aguijón',
    species: 'Naganadel',
    title: 'UB-07 Naganadel · Lluvia Ácida en Vayra',
    regionLabel: 'Vayra (Selvas del Monzón)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (2× Púas Tóxicas T0)',
    introLine: 'Evolucionó de un Poipole en las selvas envenenadas por la guerra proxy de Galar.',
    gimmickLine: 'Anomalía de Brecha: 2 capas de Púas Tóxicas en tu campo desde T0 + abuso de Venoshock y Merciless.',
    entourageUnlocks: ['Naganadel', 'Poipole', 'Toxapex', 'Glimmora', 'Salazzle', 'Scolipede'],
    puzzleConditions: {
      weather: 'raindance',
      extendedEnvironment: true,
      biomeLabel: '☠️ Brecha UB-07 · Lluvia Ácida & 2× Púas Tóxicas',
      biomeCounterHint: 'Un tipo Veneno absorbe las Púas Tóxicas al entrar; Defog/Rapid Spin también limpia.',
      sideConditions: { p1: ['toxicspikes', 'toxicspikes'] },
      bannerLog: '¡La brecha de Naganadel cubre el campo con Lluvia Ácida y 2 capas de Púas Tóxicas!',
    },
    rivalBlocks: [
      { species: 'Naganadel', item: 'Life Orb', ability: 'Beast Boost', level: 107, teraType: 'Poison', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Venoshock', 'Draco Meteor', 'Flamethrower', 'Protect'] },
      { species: 'Toxapex', item: 'Black Sludge', ability: 'Merciless', level: 100, evs: '252 HP / 252 SpA / 4 SpD', ivs: '0 Atk', nature: 'Modest', moves: ['Venoshock', 'Scald', 'Toxic', 'Baneful Bunker'] },
      { species: 'Glimmora', item: 'Focus Sash', ability: 'Toxic Debris', level: 100, evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Venoshock', 'Power Gem', 'Earth Power', 'Spiky Shield'] },
      { species: 'Salazzle', item: 'Air Balloon', ability: 'Corrosion', level: 100, evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Fake Out', 'Venoshock', 'Flamethrower', 'Toxic'] },
      { species: 'Scolipede', item: 'Focus Sash', ability: 'Speed Boost', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Megahorn', 'Poison Jab', 'Earthquake', 'Protect'] },
      { species: 'Poipole', item: 'Eviolite', ability: 'Beast Boost', level: 100, evs: '252 HP / 4 Def / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Venoshock', 'Helping Hand', 'Toxic', 'Protect'] },
    ],
  },
  {
    id: 'ub-hunt-06-kartana',
    order: 6,
    code: 'UB-04 Tajo',
    species: 'Kartana',
    title: 'UB-04 Kartana · El Duelo de Un Segundo (1v1)',
    regionLabel: 'Shentai (Montañas de los Templos)',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Puzzle 1v1 (+6 Spe / +2 Atk T0)',
    introLine: 'Una hoja de papel alienígena partiendo monasterios milenarios por la mitad.',
    gimmickLine: 'Puzzle de Muerte Instantánea: Kartana Nv.115 arranca con +6 Velocidad y +2 Ataque. ¡Usa Focus Sash, Fuego especial, Prankster o Counter!',
    entourageUnlocks: ['Kartana'],
    puzzleConditions: {
      biomeLabel: '⚔️ Brecha UB-04 · El Duelo de Un Segundo (+6 Spe / +2 Atk)',
      biomeCounterHint: 'Usa Focus Sash + ataque especial de Fuego, Prankster Will-O-Wisp o un tanque físico con Counter.',
      pokemonModifiers: [
        { side: 'p2', slotOrSpecies: 'Kartana', boosts: { spe: 6, atk: 2 } },
      ],
      bannerLog: '¡Kartana rasga el aire a velocidad imposible (+6 Spe / +2 Atk)!',
    },
    rivalBlocks: [
      { species: 'Kartana', item: 'Life Orb', ability: 'Beast Boost', level: 115, teraType: 'Steel', evs: '252 Atk / 4 Def / 252 Spe', nature: 'Jolly', moves: ['Leaf Blade', 'Smart Strike', 'Sacred Sword', 'Night Slash'] },
    ],
  },
  {
    id: 'ub-hunt-07-celesteela',
    order: 7,
    code: 'UB-04 Cohete',
    species: 'Celesteela',
    title: 'UB-04 Celesteela · Guerra de Desgaste',
    regionLabel: 'Confederación Tohjo (Bosques de Bambú)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Stall Pesado)',
    introLine: 'Los aldeanos de Tohjo creen que es un misil secreto de Galar drenando el bosque.',
    gimmickLine: 'Anomalía de Brecha: Celesteela (+1 Def/+1 SpD T0) y su séquito aéreo/acero te desgastan con Leech Seed y Stall.',
    entourageUnlocks: ['Celesteela', 'Skarmory', 'Corviknight', 'Ferrothorn', 'Toxapex', 'Blissey'],
    puzzleConditions: {
      biomeLabel: '🚀 Brecha UB-04 · Fortaleza Celeste (+1 Def / +1 SpD)',
      biomeCounterHint: 'Lleva Taunt, ataques Eléctrico/Fuego especiales o rompemuros con Knock Off.',
      pokemonModifiers: [
        { side: 'p2', slotOrSpecies: 'Celesteela', boosts: { def: 1, spd: 1 } },
      ],
      bannerLog: '¡Celesteela blinda sus propulsores antes de despegar (+1 Def / +1 SpD)!',
    },
    rivalBlocks: [
      { species: 'Celesteela', item: 'Leftovers', ability: 'Beast Boost', level: 108, teraType: 'Dragon', evs: '252 HP / 128 Def / 128 SpD', nature: 'Sassy', moves: ['Leech Seed', 'Heavy Slam', 'Flamethrower', 'Protect'] },
      { species: 'Ferrothorn', item: 'Rocky Helmet', ability: 'Iron Barbs', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Spe', nature: 'Relaxed', moves: ['Leech Seed', 'Gyro Ball', 'Body Press', 'Protect'] },
      { species: 'Skarmory', item: 'Rocky Helmet', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Def / 4 SpD', nature: 'Impish', moves: ['Body Press', 'Iron Defense', 'Tailwind', 'Roost'] },
      { species: 'Corviknight', item: 'Leftovers', ability: 'Pressure', level: 100, evs: '252 HP / 168 Def / 88 SpD', nature: 'Impish', moves: ['Brave Bird', 'Body Press', 'Roost', 'Protect'] },
      { species: 'Toxapex', item: 'Black Sludge', ability: 'Regenerator', level: 100, evs: '252 HP / 148 Def / 108 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Toxic', 'Scald', 'Recover', 'Baneful Bunker'] },
      { species: 'Blissey', item: 'Heavy-Duty Boots', ability: 'Natural Cure', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Seismic Toss', 'Soft-Boiled', 'Heal Pulse', 'Protect'] },
    ],
  },
  {
    id: 'ub-hunt-08-buzzwole',
    order: 8,
    code: 'UB-02 Expansión',
    species: 'Buzzwole',
    title: 'UB-02 Buzzwole · Escuadrón Husbando / Gymbros',
    regionLabel: 'Tarran (La Colonia Penal)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Gymbros)',
    introLine: 'Aterrizó en la colonia penal de Tarran y empezó a posar hasta que los Pokémon más mamados lo siguieron por puro respeto.',
    gimmickLine: 'Presión física brutal con Intimidación, Mega-Gallade, Mega-Lucario y Urshifu.',
    entourageUnlocks: ['Buzzwole', 'Gallade', 'Lucario', 'Incineroar', 'Conkeldurr', 'Urshifu'],
    rivalBlocks: [
      { species: 'Buzzwole', item: 'Assault Vest', ability: 'Beast Boost', level: 108, teraType: 'Fighting', evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Leech Life', 'Drain Punch', 'Ice Punch', 'Earthquake'] },
      { species: 'Incineroar', item: 'Sitrus Berry', ability: 'Intimidate', level: 100, evs: '252 HP / 116 Def / 140 SpD', nature: 'Careful', moves: ['Fake Out', 'Flare Blitz', 'Knock Off', 'Parting Shot'] },
      { species: 'Gallade', item: 'Galladite', ability: 'Sharpness', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Sacred Sword', 'Psycho Cut', 'Wide Guard', 'Protect'] },
      { species: 'Lucario', item: 'Lucarionite', ability: 'Inner Focus', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Close Combat', 'Meteor Mash', 'Bullet Punch', 'Protect'] },
      { species: 'Conkeldurr', item: 'Flame Orb', ability: 'Guts', level: 100, evs: '252 HP / 252 Atk / 4 SpD', nature: 'Adamant', moves: ['Drain Punch', 'Mach Punch', 'Facade', 'Protect'] },
      { species: 'Urshifu', item: 'Focus Sash', ability: 'Unseen Fist', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Wicked Blow', 'Close Combat', 'Sucker Punch', 'Detect'] },
    ],
  },
  {
    id: 'ub-hunt-09-guzzlord',
    order: 9,
    code: 'UB-05 Voracidad',
    species: 'Guzzlord',
    title: 'UB-05 Guzzlord · Aberración de Cielo Oscuro',
    regionLabel: 'Aura (Orre)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Raid Shadow UB · Dobles (Cielo Oscuro + 5 Soportes)',
    introLine: 'Cayó en la guerra civil de Orre y devoró un cargamento entero de Pokémon Oscuros de la CRU.',
    gimmickLine: 'RAID SHADOW: Guzzlord Oscuro con Cielo Oscuro, Ingrain + Aqua Ring en T0 y 5 soportes dedicados a curarlo y protegerlo.',
    entourageUnlocks: ['Guzzlord', 'Comfey', 'Clefairy', 'Blissey', 'Alcremie', 'Grimmsnarl'],
    shadowSpecies: ['Guzzlord'],
    shadowSkyAtStart: true,
    puzzleConditions: {
      weather: 'shadowsky',
      extendedEnvironment: true,
      biomeLabel: '🌑 RAID SHADOW UB-05 · Cielo Oscuro + Ingrain + Aqua Ring',
      biomeCounterHint: 'Las Hadas son inmunes a Shadow y pegan ×4 a Guzzlord; usa Psychic Noise para cortar la curación.',
      pokemonModifiers: [
        {
          side: 'p2',
          slotOrSpecies: 'Guzzlord',
          boosts: { def: 1, spd: 1 },
          volatiles: ['ingrain', 'aquaring'],
        },
      ],
      bannerLog: '¡Guzzlord Oscuro devora el cielo de Orre! Cielo Oscuro, Arraigo y Acua Aro activos.',
    },
    rivalBlocks: [
      { species: 'Guzzlord', item: 'Leftovers', ability: 'Beast Boost', level: 112, teraType: 'Dark', evs: '252 HP / 128 Def / 128 SpD', nature: 'Relaxed', moves: ['Shadow Rush', 'Shadow End', 'Shadow Storm', 'Shadow Tear'] },
      { species: 'Comfey', item: 'Sitrus Berry', ability: 'Triage', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Floral Healing', 'Draining Kiss', 'Trick Room', 'Protect'] },
      { species: 'Clefairy', item: 'Eviolite', ability: 'Friend Guard', level: 100, evs: '252 HP / 164 Def / 92 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Follow Me', 'Heal Pulse', 'Helping Hand', 'Protect'] },
      { species: 'Blissey', item: 'Leftovers', ability: 'Healer', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Heal Pulse', 'Life Dew', 'Soft-Boiled', 'Protect'] },
      { species: 'Alcremie', item: 'Focus Sash', ability: 'Sweet Veil', level: 100, evs: '252 HP / 252 Def / 4 SpD', ivs: '0 Atk', nature: 'Bold', moves: ['Decorate', 'Dazzling Gleam', 'Recover', 'Protect'] },
      { species: 'Grimmsnarl', item: 'Light Clay', ability: 'Prankster', level: 100, evs: '252 HP / 132 Def / 124 SpD', nature: 'Careful', moves: ['Reflect', 'Light Screen', 'Spirit Break', 'Taunt'] },
    ],
  },
  {
    id: 'ub-hunt-10-blacephalon',
    order: 10,
    code: 'UB-08 Explosivo',
    species: 'Blacephalon',
    title: 'UB-08 Blacephalon · Caos Explosivo en Pokétopia',
    regionLabel: 'Pokétopia (Coliseo Flotante del Atlántico)',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Cacería UB · Dobles (Mind Blown & Explosion)',
    introLine: 'El payaso pirotécnico secuestró el casino flotante de los oligarcas de la CRU justo antes de tu regreso a Galar.',
    gimmickLine: '¡Administra bien Protect e inmunidades Fantasma/Damp! Todo el equipo rival vuela el tablero con Mind Blown y Explosion.',
    entourageUnlocks: ['Blacephalon', 'Electrode-Hisui', 'Glimmora', 'Drifblim', 'Garganacl', 'Glalie'],
    rivalBlocks: [
      { species: 'Blacephalon', item: 'Focus Sash', ability: 'Beast Boost', level: 110, teraType: 'Fire', evs: '4 HP / 252 SpA / 252 Spe', ivs: '0 Atk', nature: 'Timid', moves: ['Mind Blown', 'Shadow Ball', 'Heat Wave', 'Protect'] },
      { species: 'Electrode-Hisui', item: 'Focus Sash', ability: 'Aftermath', level: 100, evs: '4 Atk / 252 SpA / 252 Spe', nature: 'Hasty', moves: ['Chloroblast', 'Explosion', 'Thunderbolt', 'Protect'] },
      { species: 'Glalie', item: 'Glalitite', ability: 'Inner Focus', level: 100, evs: '252 Atk / 4 SpD / 252 Spe', nature: 'Jolly', moves: ['Explosion', 'Ice Shard', 'Freeze-Dry', 'Protect'] },
      { species: 'Drifblim', item: 'Psychic Seed', ability: 'Aftermath', level: 100, evs: '252 HP / 4 Def / 252 Spe', nature: 'Timid', moves: ['Tailwind', 'Will-O-Wisp', 'Shadow Ball', 'Explosion'] },
      { species: 'Glimmora', item: 'Power Herb', ability: 'Toxic Debris', level: 100, evs: '4 HP / 252 SpA / 252 Spe', nature: 'Timid', moves: ['Meteor Beam', 'Sludge Wave', 'Mortal Spin', 'Spiky Shield'] },
      { species: 'Garganacl', item: 'Custap Berry', ability: 'Sturdy', level: 100, evs: '252 HP / 252 Atk / 4 Def', nature: 'Adamant', moves: ['Salt Cure', 'Explosion', 'Wide Guard', 'Protect'] },
    ],
  },
];

export function resolveUltraBeastHuntBattle(
  spec: UltraBeastHuntSpec,
  flags: StoryFlags
): ResolvedBattleConfig {
  const playerBlocks =
    spec.format === 'singles' && spec.id === 'ub-hunt-06-kartana'
      ? defaultExilePlayerTeam().slice(0, 3)
      : defaultExilePlayerTeam();

  return {
    chapterId: spec.id,
    format: spec.format,
    formatId: spec.formatId,
    formatLabel: spec.formatLabel,
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: `${spec.code} · ${spec.species}`,
    rivalTitle: `Brecha de Ultraente · ${spec.regionLabel}`,
    rivalCharId: 'colossus_keeper',
    arenaTheme: 'titan-sanctum',
    playerTeamSummary: 'Escolta Real / Equipo de Campaña',
    rivalTeamSummary: `${spec.species} + séquito (${spec.entourageUnlocks.join(', ')})`,
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(spec.rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: spec.rivalBlocks.length,
      totalSlots: spec.rivalBlocks.length,
      intelLabel: `Expediente ${spec.code} · Radar de Aura`,
      intelNote: spec.gimmickLine,
      levelCap: 100,
      hasBossAce: true,
      bossAceWarning: `${spec.species} (Beast Boost · Nivel ${spec.rivalBlocks[0].level})`,
    },
    puzzleConditions: spec.puzzleConditions,
    shadowMeta: spec.shadowSpecies
      ? {
          p2ShadowSpecies: spec.shadowSpecies,
        }
      : undefined,
    scriptedEnemyRules: [],
    traces: [
      {
        id: `${spec.id}-trace`,
        category: 'rival-team',
        choiceLabel: `${spec.code} (${spec.regionLabel})`,
        flagKey: 'ub_hunt',
        flagValue: spec.species,
        effectTitle: spec.title,
        effectDetail: `${spec.gimmickLine} Victoria desbloquea: ${spec.entourageUnlocks.join(', ')}.`,
      },
    ],
    flags,
  };
}

export function buildUltraBeastHuntChapters(): ChapterDefinition[] {
  return ULTRA_BEAST_HUNTS.map((spec) => ({
    id: spec.id,
    category: 'challenges' as const,
    number: `EXPEDIENTE UB-${String(spec.order).padStart(2, '0')}`,
    title: spec.title,
    subtitle: `${spec.regionLabel} · ${spec.code}`,
    tag: `APÉNDICE NEGRO · ${spec.code}`,
    format: spec.format,
    formatId: spec.formatId as ChapterDefinition['formatId'],
    formatLabel: spec.formatLabel,
    difficulty: spec.order >= 8 ? 'Extremo (UB)' : 'Difícil (UB)',
    description: `${spec.introLine} ${spec.gimmickLine}`,
    accentColor: spec.shadowSpecies ? 'purple' : 'amber',
    teamMode: 'campaign' as const,
    teamEditPolicy: 'editable' as const,
    showcaseSprite: {
      mode: 'boss' as const,
      species: spec.species,
      caption: `${spec.code} · ${spec.species}`,
    },
    featuredPokemon: spec.entourageUnlocks.slice(0, 4),
    rivalPreview: `${spec.code} · ${spec.species}`,
    rivalProfile: {
      name: `${spec.code} · ${spec.species}`,
      title: `Brecha de Ultraente · ${spec.regionLabel}`,
      bio: spec.introLine,
      tacticalInsight: spec.gimmickLine,
      archetypeTag: `Apéndice Negro · Tramo ${Math.ceil(spec.order / 2.5)}`,
    },
    bgmTrack: 'ub_breach.mp3',
    inkSource: makeUbInk(
      spec.code,
      spec.species,
      spec.regionLabel,
      spec.introLine,
      spec.gimmickLine
    ),
    resolveBattleConfig: (flags) => resolveUltraBeastHuntBattle(spec, flags),
    getEpilogue: (won) => ({
      headline: won
        ? `Brecha de ${spec.species} sellada en ${spec.regionLabel}`
        : `${spec.species} desgarró el campo de batalla`,
      subheadline: won
        ? `Expediente ${spec.code} cerrado · Séquito desbloqueado en Pokédex`
        : `La anomalía ${spec.code} sigue activa en ${spec.regionLabel}`,
      badgeText: won ? 'BRECHA CERRADA · APÉNDICE NEGRO' : 'BRECHA ACTIVA',
      paragraphs: [
        won
          ? `Tu Aura sella la grieta dimensional en ${spec.regionLabel}. El expediente ${spec.code} queda registrado y el séquito (${spec.entourageUnlocks.join(', ')}) está disponible para tu Teambuilder.`
          : `La anomalía de ${spec.species} superó tu defensa. Ajusta tu equipo contra su regla única y vuelve a cerrar la brecha.`,
      ],
    }),
  }));
}
