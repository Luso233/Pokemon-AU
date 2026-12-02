import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Flame,
  Globe2,
  Lock,
  MapPin,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { toID } from '@pkmn/sim';
import {
  BLACK_APPENDIX_UB_DOSSIERS,
  getFaunaImperialEntries,
  getMythicCodexFullEntries,
  getUltraBeastFullEntries,
  IMPERIAL_REGION_ORDER,
  IMPERIAL_REGION_RING_META,
  MYTHIC_CODEX_TIERS,
  REAL_WORLD_HABITAT_META,
  type FullImperialPokedexEntry,
  type MythicFolkloreTier,
  type PokedexSpeciesCategory,
  type RealWorldHabitatId,
} from '../data/imperialPokedex';
import { WORLD_BLOCS, type WorldBlocId } from '../data/worldGeopolitics';
import { PokemonSprite } from './PokemonSprite';

interface ImperialPokedexModalProps {
  open: boolean;
  completedChapterIds: string[];
  unlockedPokedexSpecies?: string[];
  /** Baby Mode or Dev Mode bypasses UB spoiler hiding. */
  revealAllSpoilers?: boolean;
  onClose: () => void;
}

const ALL_TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
] as const;

const FAUNA_CATEGORIES: PokedexSpeciesCategory[] = [
  'Estándar',
  'Starter',
  'Baby',
  'Fossil',
  'Pseudo-Legendary',
  'Paradox',
];

type SortMode = 'imperial' | 'national' | 'bst' | 'spe' | 'atk' | 'spa';

const PAGE_SIZE = 60;

export const ImperialPokedexModal: React.FC<ImperialPokedexModalProps> = ({
  open,
  completedChapterIds,
  unlockedPokedexSpecies = [],
  revealAllSpoilers = false,
  onClose,
}) => {
  // All hooks MUST be called unconditionally before any early return (React #310 guard)
  const [tome, setTome] = useState<'fauna' | 'mythic' | 'ub'>('fauna');
  const [search, setSearch] = useState('');
  const [blocFilter, setBlocFilter] = useState<'all' | WorldBlocId>('all');
  const [habitatFilter, setHabitatFilter] = useState<'all' | RealWorldHabitatId>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | PokedexSpeciesCategory>('all');
  const [unlockFilter, setUnlockFilter] = useState<'all' | 'unlocked'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('imperial');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Tome II filters
  const [mythicSearch, setMythicSearch] = useState('');
  const [mythicBlocFilter, setMythicBlocFilter] = useState<'all' | WorldBlocId>('all');
  const [mythicTypeFilter, setMythicTypeFilter] = useState<string>('all');

  const faunaEntries = useMemo(() => (open ? getFaunaImperialEntries() : []), [open]);
  const mythicEntries = useMemo(() => (open ? getMythicCodexFullEntries() : []), [open]);
  const ubEntriesById = useMemo(() => {
    const map = new Map<string, FullImperialPokedexEntry>();
    if (!open) return map;
    for (const e of getUltraBeastFullEntries()) map.set(e.id, e);
    return map;
  }, [open]);

  const unlockedSet = useMemo(() => {
    const s = new Set<string>();
    for (const sp of unlockedPokedexSpecies) s.add(toID(sp));
    return s;
  }, [unlockedPokedexSpecies]);

  const filteredFauna = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = faunaEntries.filter((e) => {
      if (blocFilter !== 'all' && e.worldBlocId !== blocFilter) return false;
      if (habitatFilter !== 'all' && e.realWorldHabitat !== habitatFilter) return false;
      if (typeFilter !== 'all' && !e.types.includes(typeFilter)) return false;
      if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
      if (unlockFilter === 'unlocked' && !unlockedSet.has(e.id)) return false;
      if (q) {
        const hay = `${e.species} ${e.nationalNum} ${e.imperialNum} ${e.unlockRegionName} ${e.realWorldHabitatLabel} ${e.animalBasis} ${e.abilities.join(' ')} ${e.hiddenAbility ?? ''} ${e.types.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'imperial') return list;
    const copy = [...list];
    if (sortMode === 'national') {
      copy.sort((a, b) => a.nationalNum - b.nationalNum || a.species.localeCompare(b.species));
    } else if (sortMode === 'bst') {
      copy.sort((a, b) => b.baseStats.bst - a.baseStats.bst || a.nationalNum - b.nationalNum);
    } else if (sortMode === 'spe') {
      copy.sort((a, b) => b.baseStats.spe - a.baseStats.spe || b.baseStats.bst - a.baseStats.bst);
    } else if (sortMode === 'atk') {
      copy.sort((a, b) => b.baseStats.atk - a.baseStats.atk || b.baseStats.bst - a.baseStats.bst);
    } else if (sortMode === 'spa') {
      copy.sort((a, b) => b.baseStats.spa - a.baseStats.spa || b.baseStats.bst - a.baseStats.bst);
    }
    return copy;
  }, [faunaEntries, blocFilter, habitatFilter, typeFilter, categoryFilter, unlockFilter, unlockedSet, search, sortMode]);

  const filteredMythic = useMemo(() => {
    const q = mythicSearch.trim().toLowerCase();
    return mythicEntries.filter((e) => {
      if (mythicBlocFilter !== 'all' && e.worldBlocId !== mythicBlocFilter) return false;
      if (mythicTypeFilter !== 'all' && !e.types.includes(mythicTypeFilter)) return false;
      if (q) {
        const hay = `${e.species} ${e.nationalNum} ${e.unlockRegionName} ${e.realWorldHabitatLabel} ${e.animalBasis} ${e.abilities.join(' ')} ${e.hiddenAbility ?? ''} ${e.types.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mythicEntries, mythicSearch, mythicBlocFilter, mythicTypeFilter]);

  if (!open) return null;

  const completedSet = new Set(completedChapterIds);
  const showMarginNotes = completedChapterIds.length > 0;
  const pageEntries = filteredFauna.slice(0, visibleCount);
  const hasFilters =
    search.trim() !== '' ||
    blocFilter !== 'all' ||
    habitatFilter !== 'all' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    unlockFilter !== 'all';

  const visibleUbDossiers = BLACK_APPENDIX_UB_DOSSIERS.filter(
    (ub) => revealAllSpoilers || completedSet.has(ub.chapterId)
  );
  const hiddenUbCount = BLACK_APPENDIX_UB_DOSSIERS.length - visibleUbDossiers.length;

  const resetFilters = () => {
    setSearch('');
    setBlocFilter('all');
    setHabitatFilter('all');
    setTypeFilter('all');
    setCategoryFilter('all');
    setUnlockFilter('all');
    setSortMode('imperial');
    setVisibleCount(PAGE_SIZE);
  };

  const renderSpeciesCard = (entry: FullImperialPokedexEntry, prefixLabel: string) => {
    const isUnlocked = unlockedSet.has(entry.id);
    const habMeta = REAL_WORLD_HABITAT_META[entry.realWorldHabitat];
    return (
      <div
        key={entry.id}
        className={`flex flex-col justify-between rounded-2xl border p-3 ${
          isUnlocked
            ? 'border-emerald-400/35 bg-slate-950/80'
            : 'border-slate-800 bg-slate-950/65'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <PokemonSprite species={entry.species} className="h-12 w-12 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-code text-[10px] font-bold text-amber-300">
                    {prefixLabel} #{String(entry.imperialNum).padStart(4, '0')}
                  </span>
                  <span className="font-mono-code text-[10px] text-slate-500">
                    NDEX #{String(entry.nationalNum).padStart(4, '0')}
                  </span>
                </div>
                <p className="truncate font-display text-sm font-bold text-white">
                  {entry.species}
                </p>
                <div className="mt-0.5 flex flex-wrap gap-1">
                  {entry.types.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-slate-800 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                  {entry.category !== 'Estándar' && (
                    <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[9.5px] font-bold text-purple-200">
                      {entry.category}
                    </span>
                  )}
                </div>
              </div>
            </div>
            {isUnlocked && (
              <span className="shrink-0 rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[9.5px] font-bold text-emerald-300">
                ✓
              </span>
            )}
          </div>

          {/* Biogeography pills */}
          <div className="mt-2 space-y-1 rounded-xl border border-slate-800/90 bg-slate-900/70 p-2 text-[10.5px]">
            <div className="flex items-center gap-1.5 text-amber-200">
              <MapPin className="h-3 w-3 shrink-0 text-amber-400" />
              <span className="truncate font-semibold">{entry.unlockRegionShort}</span>
              <span className="truncate text-slate-400">· {entry.imperialRegion}</span>
            </div>
            <div className="flex items-center gap-1.5 text-cyan-200">
              <Globe2 className="h-3 w-3 shrink-0 text-cyan-400" />
              <span className="truncate">
                {habMeta.emoji} {habMeta.shortLabel}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">{entry.animalBasis}</p>
          </div>

          {/* Base Stats + Abilities */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-300">
            <span className="font-mono-code font-bold text-amber-300">
              BST {entry.baseStats.bst}
            </span>
            <span className="font-mono-code text-slate-400">
              {entry.baseStats.hp}/{entry.baseStats.atk}/{entry.baseStats.def}/{entry.baseStats.spa}/{entry.baseStats.spd}/{entry.baseStats.spe}
            </span>
          </div>
          <p
            className="mt-1 truncate text-[10px] text-slate-400"
            title={`Habilidades: ${entry.abilities.join(', ')}${entry.hiddenAbility ? ` · HA: ${entry.hiddenAbility}` : ''}`}
          >
            {entry.abilities.join(' / ')}
            {entry.hiddenAbility ? ` · HA: ${entry.hiddenAbility}` : ''}
          </p>
        </div>

        {/* Propaganda & Margin Notes (when present) */}
        {entry.crownPropaganda && (
          <div className="mt-2 border-t border-slate-800 pt-2">
            <p className="text-[10.5px] italic text-slate-300">«{entry.crownPropaganda}»</p>
            {showMarginNotes && entry.marginNote && (
              <p className="mt-1 rounded-lg bg-cyan-500/10 px-2 py-1 text-[10px] text-cyan-200">
                <span className="font-bold">{entry.marginAuthor}:</span> {entry.marginNote}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-2 backdrop-blur-md sm:p-5">
      <div className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-amber-400/35 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950/80 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-display text-base font-bold text-white sm:text-lg">
                Índice Real de Wyndon
              </h2>
              <p className="text-[11px] text-slate-400">
                Pokédex Imperial en 3 Tomos · Fauna ({faunaEntries.length}) · Códice Mítico ({mythicEntries.length}) · UB ({visibleUbDossiers.length}/{BLACK_APPENDIX_UB_DOSSIERS.length})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 transition hover:border-amber-400/50 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Tome Tabs */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-white/10 bg-slate-950/50 p-2 sm:px-6">
          <button
            onClick={() => setTome('fauna')}
            className={`rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'fauna'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            I. Fauna ({faunaEntries.length})
          </button>
          <button
            onClick={() => setTome('mythic')}
            className={`rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'mythic'
                ? 'bg-purple-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            II. Códice Mítico ({mythicEntries.length})
          </button>
          <button
            onClick={() => setTome('ub')}
            className={`rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'ub'
                ? 'bg-rose-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            III. Apéndice UB ({visibleUbDossiers.length}/{BLACK_APPENDIX_UB_DOSSIERS.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3 overflow-y-auto p-3 sm:p-5">
          {tome === 'fauna' && (
            <>
              {/* Imperial order strip */}
              <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-amber-400/20 bg-amber-500/10 px-3 py-2 text-[10.5px] text-amber-100">
                <span className="mr-1 font-bold text-amber-300">Orden 0°:</span>
                {IMPERIAL_REGION_ORDER.map((reg, idx) => (
                  <span
                    key={reg}
                    title={IMPERIAL_REGION_RING_META[reg].crownBias}
                    className="rounded-md border border-amber-400/25 bg-slate-950/60 px-1.5 py-0.5 font-semibold text-amber-200"
                  >
                    {idx + 1}.{reg}
                  </span>
                ))}
              </div>

              {/* Filter Toolbar */}
              <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/75 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-[180px] flex-1">
                    <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      placeholder="Buscar Pokémon, #Dex, habilidad, animal o región..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => { setUnlockFilter('all'); setVisibleCount(PAGE_SIZE); }}
                      className={`rounded-lg px-2 py-1 font-semibold cursor-pointer ${
                        unlockFilter === 'all' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Todos
                    </button>
                    <button
                      type="button"
                      onClick={() => { setUnlockFilter('unlocked'); setVisibleCount(PAGE_SIZE); }}
                      className={`rounded-lg px-2 py-1 font-semibold cursor-pointer ${
                        unlockFilter === 'unlocked' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Desbloqueados ({unlockedSet.size})
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  <select
                    value={blocFilter}
                    onChange={(e) => { setBlocFilter(e.target.value as 'all' | WorldBlocId); setVisibleCount(PAGE_SIZE); }}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-amber-400 focus:outline-none"
                    title="Región in-game de desbloqueo"
                  >
                    <option value="all">📍 Región (Todas · 18)</option>
                    {WORLD_BLOCS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName} · {b.name.split('(')[0].trim()}
                      </option>
                    ))}
                  </select>

                  <select
                    value={habitatFilter}
                    onChange={(e) => { setHabitatFilter(e.target.value as 'all' | RealWorldHabitatId); setVisibleCount(PAGE_SIZE); }}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-amber-400 focus:outline-none"
                    title="Hábitat real en la Tierra"
                  >
                    <option value="all">🌍 Hábitat Tierra (Todos)</option>
                    {(Object.keys(REAL_WORLD_HABITAT_META) as RealWorldHabitatId[]).map((hId) => (
                      <option key={hId} value={hId}>
                        {REAL_WORLD_HABITAT_META[hId].emoji} {REAL_WORLD_HABITAT_META[hId].shortLabel}
                      </option>
                    ))}
                  </select>

                  <select
                    value={typeFilter}
                    onChange={(e) => { setTypeFilter(e.target.value); setVisibleCount(PAGE_SIZE); }}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-amber-400 focus:outline-none"
                    title="Tipo elemental"
                  >
                    <option value="all">⚡ Tipo (Todos)</option>
                    {ALL_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>

                  <select
                    value={categoryFilter}
                    onChange={(e) => { setCategoryFilter(e.target.value as 'all' | PokedexSpeciesCategory); setVisibleCount(PAGE_SIZE); }}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-amber-400 focus:outline-none"
                    title="Categoría"
                  >
                    <option value="all">🏷️ Categoría (Todas)</option>
                    {FAUNA_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>

                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-amber-400 focus:outline-none sm:col-span-1"
                    title="Ordenar por"
                  >
                    <option value="imperial">Orden: Índice Imperial</option>
                    <option value="national">Orden: Dex Nacional #</option>
                    <option value="bst">Orden: BST ↓</option>
                    <option value="spe">Orden: Velocidad ↓</option>
                    <option value="atk">Orden: Ataque ↓</option>
                    <option value="spa">Orden: Atq. Esp. ↓</option>
                  </select>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Mostrando <strong className="text-amber-300">{pageEntries.length}</strong> de{' '}
                    <strong className="text-white">{filteredFauna.length}</strong> especies de Fauna
                  </span>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="rounded-lg border border-slate-700 px-2 py-0.5 text-[10.5px] font-semibold text-amber-300 hover:border-amber-400 cursor-pointer"
                    >
                      Limpiar filtros
                    </button>
                  )}
                </div>
              </div>

              {/* Species Grid */}
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {pageEntries.map((entry) => renderSpeciesCard(entry, 'IMP'))}
              </div>

              {visibleCount < filteredFauna.length && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25 cursor-pointer"
                  >
                    Mostrar {Math.min(PAGE_SIZE, filteredFauna.length - visibleCount)} más (quedan{' '}
                    {filteredFauna.length - visibleCount})
                  </button>
                </div>
              )}
            </>
          )}

          {tome === 'mythic' && (
            <div className="space-y-4">
              {/* Tome II Filter Toolbar */}
              <div className="grid grid-cols-1 gap-2 rounded-2xl border border-purple-400/25 bg-slate-950/75 p-3 sm:grid-cols-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={mythicSearch}
                    onChange={(e) => setMythicSearch(e.target.value)}
                    placeholder="Buscar Legendario, habilidad o región..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <select
                  value={mythicBlocFilter}
                  onChange={(e) => setMythicBlocFilter(e.target.value as 'all' | WorldBlocId)}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-purple-400 focus:outline-none"
                >
                  <option value="all">📍 Región (Todas · 18)</option>
                  {WORLD_BLOCS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.shortName} · {b.name.split('(')[0].trim()}
                    </option>
                  ))}
                </select>
                <select
                  value={mythicTypeFilter}
                  onChange={(e) => setMythicTypeFilter(e.target.value)}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-100 focus:border-purple-400 focus:outline-none"
                >
                  <option value="all">⚡ Tipo (Todos)</option>
                  {ALL_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {([1, 2, 3, 4, 5] as MythicFolkloreTier[]).map((tierNum) => {
                const meta = MYTHIC_CODEX_TIERS[tierNum];
                const rows = filteredMythic.filter((e) => e.mythicTier === tierNum);
                if (rows.length === 0) return null;
                return (
                  <div
                    key={tierNum}
                    className="rounded-2xl border border-purple-400/25 bg-slate-950/60 p-3.5"
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-300" />
                      <h3 className="font-display text-sm font-bold text-purple-200">
                        Escalón {meta.roman} — {meta.title} ({rows.length})
                      </h3>
                      <span className="text-[10.5px] text-slate-400">· {meta.subtitle}</span>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {rows.map((entry) => renderSpeciesCard(entry, `MIT-${meta.roman}`))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tome === 'ub' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-100">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>
                    Expedientes clasificados — Nivel Corona. Cada Ultraente permanece oculto hasta superar el capítulo donde lo enfrentas.
                  </span>
                </div>
                <span className="shrink-0 rounded-lg bg-rose-500/20 px-2 py-0.5 font-mono-code text-[11px] font-bold text-rose-200">
                  {visibleUbDossiers.length}/{BLACK_APPENDIX_UB_DOSSIERS.length}
                </span>
              </div>

              {visibleUbDossiers.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/75 px-6 py-12 text-center">
                  <Lock className="h-7 w-7 text-rose-400/80" />
                  <p className="font-display text-sm font-bold text-white">
                    {hiddenUbCount} Expedientes Ultraente Clasificados
                  </p>
                  <p className="max-w-md text-xs text-slate-400">
                    Aún no has enfrentado ni sellado ninguna brecha dimensional. Avanza en la Ruta del Exilio para desclasificar los archivos del Apéndice Negro.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {visibleUbDossiers.map((ub) => {
                      const cleared = completedSet.has(ub.chapterId);
                      const dexEntry = ubEntriesById.get(toID(ub.species));
                      return (
                        <div
                          key={ub.code}
                          className={`rounded-2xl border p-3.5 ${
                            cleared
                              ? 'border-emerald-400/40 bg-emerald-500/10'
                              : 'border-rose-500/30 bg-slate-950/75'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <PokemonSprite species={ub.species} className="h-12 w-12" />
                              <div>
                                <p className="font-mono-code text-[10px] font-bold text-rose-300">
                                  {ub.code} · {ub.threatLevel}
                                </p>
                                <p className="font-display text-sm font-bold text-white">{ub.species}</p>
                                <p className="text-[10.5px] text-slate-400">{ub.regionLabel}</p>
                              </div>
                            </div>
                            <span
                              className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                                cleared
                                  ? 'bg-emerald-500/20 text-emerald-200'
                                  : 'bg-rose-500/20 text-rose-200'
                              }`}
                            >
                              {cleared ? 'SELLADA' : 'ACTIVA'}
                            </span>
                          </div>
                          {dexEntry && (
                            <div className="mt-2 space-y-1 rounded-xl border border-slate-800/80 bg-slate-900/70 p-2 text-[10px]">
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <div className="flex gap-1">
                                  {dexEntry.types.map((t) => (
                                    <span key={t} className="rounded bg-slate-800 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-slate-200">
                                      {t}
                                    </span>
                                  ))}
                                </div>
                                <span className="font-mono-code font-bold text-amber-300">
                                  BST {dexEntry.baseStats.bst} ({dexEntry.baseStats.hp}/{dexEntry.baseStats.atk}/{dexEntry.baseStats.def}/{dexEntry.baseStats.spa}/{dexEntry.baseStats.spd}/{dexEntry.baseStats.spe})
                                </span>
                              </div>
                              <p className="text-slate-400">
                                {dexEntry.abilities.join(' / ')}
                                {dexEntry.hiddenAbility ? ` · HA: ${dexEntry.hiddenAbility}` : ''}
                              </p>
                            </div>
                          )}
                          <p className="mt-2 text-[11px] text-slate-300">{ub.classifiedLog}</p>
                          <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-amber-200">
                            <Flame className="h-3 w-3 shrink-0" />
                            {ub.gimmickSummary}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  {hiddenUbCount > 0 && (
                    <p className="text-center text-[11px] text-slate-400">
                      🔒 {hiddenUbCount} expediente(s) Ultraente aún clasificados (se revelan al superar su capítulo).
                    </p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
