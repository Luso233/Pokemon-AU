import { Dex, toID } from '@pkmn/sim';
import type { ShowdownSetBlock } from './teamBuilderTree';

/**
 * Official Smogon sets JSON endpoints (maintained by @pkmn / Smogon, CORS-enabled).
 * We load Doubles OU first (for Doubles/VGC campaign defaults) and the full Gen 9 master file.
 */
const SMOGON_DOUBLES_URL = 'https://data.pkmn.cc/sets/gen9doublesou.json';
const SMOGON_GEN9_ALL_URL = 'https://data.pkmn.cc/sets/gen9.json';

const CACHE_KEY_DOUBLES = 'galar_smogon_sets_gen9doublesou_v1';
const CACHE_KEY_GEN9 = 'galar_smogon_sets_gen9_v1';
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface RawSmogonSet {
  moves?: Array<string | string[]>;
  ability?: string | string[];
  item?: string | string[];
  nature?: string | string[];
  evs?: Partial<Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', number>> | Array<Partial<Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', number>>>;
  ivs?: Partial<Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', number>>;
  teratypes?: string | string[];
  level?: number;
}

type RawSmogonSpeciesMap = Record<string, Record<string, RawSmogonSet>>;

export interface SmogonResolvedSet {
  species: string;
  setName: string;
  item: string;
  ability: string;
  nature: string;
  teraType: string;
  evs: string;
  ivs?: string;
  moves: string[];
  source: 'smogon-doubles' | 'smogon-gen9';
}

/**
 * Strict blacklist of situational / gimmick / self-sabotage moves that should NEVER
 * be auto-picked by the local randomizer, LLM validator, or default team builder.
 */
export const BANNED_GIMMICK_MOVES = new Set<string>([
  'lastresort',
  'steelroller',
  'focuspunch',
  'dreameater',
  'belch',
  'synchronoise',
  'burnup',
  'doubleshock',
  'explosion',
  'selfdestruct',
  'mistyexplosion',
  'mindblown',
  'chloroblast',
  'hyperbeam',
  'gigaimpact',
  'roaroftime',
  'rockwrecker',
  'eternabeam',
  'prismaticlaser',
  'meteorassault',
  'frenzyplant',
  'blastburn',
  'hydrocannon',
  'solarbeam',
  'solarblade',
  'skyattack',
  'bounce',
  'fly',
  'dig',
  'dive',
  'phantomforce',
  'shadowforce',
  'razorwind',
  'skullbash',
  'freezeshock',
  'iceburn',
  'futuresight',
  'doomdesire',
  'snore',
  'sleeptalk',
  'spitup',
  'swallow',
  'stockpile',
  'naturalgift',
  'fling',
  'covet',
  'thief',
  'frustration',
  'return',
  'hiddenpower',
  'terablast',
  'endeavor',
  'flail',
  'reversal',
  'finalgambit',
  'memento',
  'healingwish',
  'lunardance',
  'celebrate',
  'holdhands',
  'splash',
  'teleport',
  'copycat',
  'metronome',
  'assist',
  'naturepower',
  'bide',
  'counter',
  'mirrorcoat',
  'metalburst',
  'comeuppance',
  'uproar',
  'focusenergy',
  'laserfocus',
  'lockon',
  'mindreader',
  'outrage',
  'thrash',
  'petaldance',
  'ragingfury',
  'gigaDrainCheck',
  'pollenpuffCheck',
  'payday',
  'present',
  'falseswipe',
  'holdback',
  'feint',
  'round',
  'echoedvoice',
  'snatch',
  'meFirst',
  'afteryou',
  'quash',
  'allyswitch',
  'bestow',
  'recycle',
  'stuffcheeks',
  'teatime',
  'poltergeistCheck',
]);

/** High-value competitive staple moves prioritized by the offline fallback */
export const COMPETITIVE_STAPLE_MOVES = new Set<string>([
  'earthquake',
  'earthpower',
  'highhorsepower',
  'headlongrush',
  'closecombat',
  'drainpunch',
  'sacredsword',
  'bodypress',
  'aurasphere',
  'focusblast',
  'knockoff',
  'suckerpunch',
  'darkpulse',
  'kowtowcleave',
  'snarl',
  'foulplay',
  'uturn',
  'voltswitch',
  'flipturn',
  'partingshot',
  'protect',
  'detect',
  'spikyshield',
  'fakeout',
  'tailwind',
  'trickroom',
  'helpinghand',
  'followme',
  'ragepowder',
  'heatwave',
  'flamethrower',
  'fireblast',
  'flareblitz',
  'overheat',
  'sacredfire',
  'bitterblade',
  'armorCannon',
  'thunderbolt',
  'discharge',
  'wildcharge',
  'electrodrift',
  'icebeam',
  'blizzard',
  'iciclecrash',
  'icespinner',
  'freezedry',
  'icywind',
  'iceshard',
  'shadowball',
  'poltergeist',
  'shadowclaw',
  'shadowsneak',
  'astralbarrage',
  'ragefist',
  'moonblast',
  'dazzlinggleam',
  'playrough',
  'spiritbreak',
  'dracometeor',
  'dragonpulse',
  'dragonclaw',
  'breakingswipe',
  'scaleshot',
  'hydropump',
  'scald',
  'surf',
  'muddywater',
  'liquidation',
  'wavecrash',
  'aquajet',
  'energyball',
  'gigadrain',
  'leafstorm',
  'woodhammer',
  'grassyglide',
  'hornleech',
  'sludgebomb',
  'gunkshot',
  'poisonjab',
  'psychic',
  'psyshock',
  'expandingforce',
  'psychicnoise',
  'ironhead',
  'flashcannon',
  'makeitrain',
  'heavyslam',
  'bulletpunch',
  'rockslide',
  'stoneedge',
  'powergem',
  'meteorbeam',
  'bravebird',
  'hurricane',
  'airslash',
  'acrobatics',
  'bleakwindstorm',
  'bugbuzz',
  'xscissor',
  'firstimpression',
  'leechlife',
  'pollenpuff',
  'extremespeed',
  'hypervoice',
  'bodyslam',
  'boomburst',
  'willowisp',
  'thunderwave',
  'spore',
  'taunt',
  'encore',
  'recover',
  'roost',
  'slackoff',
  'moonlight',
  'morningsun',
  'synthesis',
  'swordsdance',
  'nastyplot',
  'calmmind',
  'dragondance',
  'quiverdance',
  'bulkup',
  'shellsmash',
  'stealthrock',
  'spikes',
  'defog',
  'rapidspin',
]);

let doublesMap: Map<string, SmogonResolvedSet> | null = null;
let gen9Map: Map<string, SmogonResolvedSet> | null = null;
let loadPromise: Promise<void> | null = null;

function pickFirst<T>(val: T | T[] | undefined): T | undefined {
  if (val === undefined || val === null) return undefined;
  return Array.isArray(val) ? val[0] : val;
}

function formatSmogonSpread(
  spread: Partial<Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', number>> | undefined
): string {
  if (!spread) return '';
  const labels: Array<[keyof typeof spread, string]> = [
    ['hp', 'HP'],
    ['atk', 'Atk'],
    ['def', 'Def'],
    ['spa', 'SpA'],
    ['spd', 'SpD'],
    ['spe', 'Spe'],
  ];
  return labels
    .filter(([k]) => typeof spread[k] === 'number' && (spread[k] as number) > 0)
    .map(([k, lbl]) => `${spread[k]} ${lbl}`)
    .join(' / ');
}

function formatSmogonIvs(
  ivs: Partial<Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', number>> | undefined
): string | undefined {
  if (!ivs) return undefined;
  const labels: Array<[keyof typeof ivs, string]> = [
    ['hp', 'HP'],
    ['atk', 'Atk'],
    ['def', 'Def'],
    ['spa', 'SpA'],
    ['spd', 'SpD'],
    ['spe', 'Spe'],
  ];
  const parts = labels
    .filter(([k]) => typeof ivs[k] === 'number')
    .map(([k, lbl]) => `${ivs[k]} ${lbl}`);
  return parts.length > 0 ? parts.join(' / ') : undefined;
}

function parseSmogonSetEntry(
  speciesName: string,
  setName: string,
  raw: RawSmogonSet,
  source: 'smogon-doubles' | 'smogon-gen9'
): SmogonResolvedSet | null {
  const sp = Dex.species.get(speciesName);
  if (!sp.exists) return null;

  const rawMoves = (raw.moves ?? [])
    .map((m) => pickFirst(m))
    .filter((m): m is string => Boolean(m && Dex.moves.get(m).exists))
    .filter((m) => !BANNED_GIMMICK_MOVES.has(toID(m)));

  if (rawMoves.length < 2) return null;

  const uniqueMoves: string[] = [];
  for (const m of rawMoves) {
    const canonical = Dex.moves.get(m).name;
    if (!uniqueMoves.includes(canonical)) uniqueMoves.push(canonical);
    if (uniqueMoves.length >= 4) break;
  }

  const rawItem = pickFirst(raw.item);
  const item = rawItem && Dex.items.get(rawItem).exists ? Dex.items.get(rawItem).name : 'Leftovers';

  const rawAbility = pickFirst(raw.ability);
  const ability =
    rawAbility && Dex.abilities.get(rawAbility).exists
      ? Dex.abilities.get(rawAbility).name
      : Object.values(sp.abilities).filter(Boolean)[0] || 'Pressure';

  const nature = pickFirst(raw.nature) || 'Modest';
  const teraType = pickFirst(raw.teratypes) || sp.types[0] || 'Normal';
  const rawEvs = Array.isArray(raw.evs) ? raw.evs[0] : raw.evs;
  const evs = formatSmogonSpread(rawEvs) || '4 HP / 252 SpA / 252 Spe';
  const ivs = formatSmogonIvs(raw.ivs);

  return {
    species: sp.name,
    setName,
    item,
    ability,
    nature,
    teraType,
    evs,
    ivs,
    moves: uniqueMoves,
    source,
  };
}

function indexFlatSetsJson(
  raw: RawSmogonSpeciesMap,
  source: 'smogon-doubles' | 'smogon-gen9'
): Map<string, SmogonResolvedSet> {
  const out = new Map<string, SmogonResolvedSet>();
  for (const [speciesName, setsObj] of Object.entries(raw)) {
    if (!setsObj || typeof setsObj !== 'object') continue;
    const entries = Object.entries(setsObj);
    for (const [setName, setData] of entries) {
      const parsed = parseSmogonSetEntry(speciesName, setName, setData, source);
      if (parsed) {
        out.set(toID(parsed.species), parsed);
        break; // Always take the #1 primary Smogon set!
      }
    }
  }
  return out;
}

/**
 * `gen9.json` has shape `{ [speciesName]: { [formatId]: { [setName]: RawSmogonSet } } }`.
 * We prefer Doubles/VGC formats first when `preferDoubles` is true, else OU/UU/RU/NU/PU/Uber.
 */
function indexGen9MasterJson(
  raw: Record<string, Record<string, Record<string, RawSmogonSet>>>,
  preferDoubles: boolean
): Map<string, SmogonResolvedSet> {
  const out = new Map<string, SmogonResolvedSet>();
  const doublesFormatPrio = [
    'gen9doublesou',
    'gen9vgc2024regg',
    'gen9vgc2024regh',
    'gen9vgc2024regf',
    'gen9doublesuu',
    'gen9doublesubers',
    'gen9ou',
    'gen9uu',
    'gen9ru',
    'gen9nu',
    'gen9pu',
    'gen9zu',
    'gen9ubers',
    'gen9nationaldex',
  ];
  const singlesFormatPrio = [
    'gen9ou',
    'gen9uu',
    'gen9ru',
    'gen9nu',
    'gen9pu',
    'gen9zu',
    'gen9ubers',
    'gen9nationaldex',
    'gen9doublesou',
    'gen9vgc2024regg',
  ];
  const prio = preferDoubles ? doublesFormatPrio : singlesFormatPrio;

  for (const [speciesName, byFormat] of Object.entries(raw)) {
    if (!byFormat || typeof byFormat !== 'object') continue;
    const formatKeys = Object.keys(byFormat);
    const orderedFormats = [
      ...prio.filter((f) => f in byFormat),
      ...formatKeys.filter((f) => !prio.includes(f)),
    ];
    let resolved: SmogonResolvedSet | null = null;
    for (const fmt of orderedFormats) {
      const setsObj = byFormat[fmt];
      if (!setsObj || typeof setsObj !== 'object') continue;
      for (const [setName, setData] of Object.entries(setsObj)) {
        const parsed = parseSmogonSetEntry(speciesName, setName, setData, 'smogon-gen9');
        if (parsed) {
          resolved = parsed;
          break;
        }
      }
      if (resolved) break;
    }
    if (resolved) {
      out.set(toID(resolved.species), resolved);
    }
  }
  return out;
}

function loadCachedJson<T>(key: string): T | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: T };
    if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function saveCachedJson<T>(key: string, data: T): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // localStorage quota exceeded on 1MB master JSON — fine, in-memory cache still works!
  }
}

/**
 * Hydrates in-memory Smogon caches immediately from localStorage if available.
 */
function hydrateFromLocalStorageIfNeeded(): void {
  if (!doublesMap) {
    const cachedDoubles = loadCachedJson<RawSmogonSpeciesMap>(CACHE_KEY_DOUBLES);
    if (cachedDoubles) {
      doublesMap = indexFlatSetsJson(cachedDoubles, 'smogon-doubles');
    }
  }
  if (!gen9Map) {
    const cachedGen9 = loadCachedJson<Record<string, Record<string, Record<string, RawSmogonSet>>>>(
      CACHE_KEY_GEN9
    );
    if (cachedGen9) {
      gen9Map = indexGen9MasterJson(cachedGen9, true);
    }
  }
}

/**
 * Preloads official Smogon Gen 9 + Doubles OU sets asynchronously (safe to call on app mount).
 */
export function preloadSmogonSets(): Promise<void> {
  hydrateFromLocalStorageIfNeeded();
  if (doublesMap && gen9Map) return Promise.resolve();
  if (loadPromise) return loadPromise;
  if (typeof fetch === 'undefined') return Promise.resolve();

  loadPromise = (async () => {
    try {
      const [doubRes, allRes] = await Promise.allSettled([
        doublesMap ? Promise.resolve(null) : fetch(SMOGON_DOUBLES_URL),
        gen9Map ? Promise.resolve(null) : fetch(SMOGON_GEN9_ALL_URL),
      ]);

      if (doubRes.status === 'fulfilled' && doubRes.value && doubRes.value.ok) {
        const json = (await doubRes.value.json()) as RawSmogonSpeciesMap;
        doublesMap = indexFlatSetsJson(json, 'smogon-doubles');
        saveCachedJson(CACHE_KEY_DOUBLES, json);
      }
      if (allRes.status === 'fulfilled' && allRes.value && allRes.value.ok) {
        const json = (await allRes.value.json()) as Record<
          string,
          Record<string, Record<string, RawSmogonSet>>
        >;
        gen9Map = indexGen9MasterJson(json, true);
        // gen9.json is ~1.1MB; cache compactly if quota permits
        saveCachedJson(CACHE_KEY_GEN9, json);
      }
    } catch {
      // Offline / blocked network -> graceful fallback to clean local sets
    } finally {
      loadPromise = null;
    }
  })();

  return loadPromise;
}

/**
 * Synchronous lookup of the #1 Smogon competitive set for a species (returns null if not yet loaded or unavailable).
 */
export function getSmogonSetSync(
  speciesName: string,
  preferDoubles = true
): SmogonResolvedSet | null {
  hydrateFromLocalStorageIfNeeded();
  const sp = Dex.species.get(speciesName);
  const id = toID(sp.exists ? sp.name : speciesName);
  if (preferDoubles && doublesMap?.has(id)) {
    return doublesMap.get(id)!;
  }
  if (gen9Map?.has(id)) {
    return gen9Map.get(id)!;
  }
  if (doublesMap?.has(id)) {
    return doublesMap.get(id)!;
  }
  return null;
}

/**
 * Converts a resolved Smogon set into a standard `ShowdownSetBlock`.
 */
export function smogonSetToShowdownBlock(set: SmogonResolvedSet): ShowdownSetBlock {
  return {
    species: set.species,
    item: set.item,
    ability: set.ability,
    level: 100,
    teraType: set.teraType,
    evs: set.evs,
    ivs: set.ivs,
    nature: set.nature,
    moves: [...set.moves],
  };
}
