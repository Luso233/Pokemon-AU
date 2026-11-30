import React, { useState } from 'react';
import { BookOpen, Flame, ShieldAlert, Sparkles, X } from 'lucide-react';
import {
  BLACK_APPENDIX_UB_DOSSIERS,
  FEATURED_FAUNA_PROPAGANDA,
  IMPERIAL_REGION_ORDER,
  IMPERIAL_REGION_RING_META,
  MYTHIC_CODEX_ENTRIES,
  MYTHIC_CODEX_TIERS,
  type MythicFolkloreTier,
} from '../data/imperialPokedex';
import { PokemonSprite } from './PokemonSprite';

interface ImperialPokedexModalProps {
  open: boolean;
  completedChapterIds: string[];
  onClose: () => void;
}

export const ImperialPokedexModal: React.FC<ImperialPokedexModalProps> = ({
  open,
  completedChapterIds,
  onClose,
}) => {
  const [tome, setTome] = useState<'fauna' | 'mythic' | 'ub'>('fauna');
  if (!open) return null;

  const completedSet = new Set(completedChapterIds);
  const showMarginNotes = completedChapterIds.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6">
      <div className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-amber-400/35 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950/80 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-display text-base font-bold text-white sm:text-lg">
                Índice Real de Wyndon
              </h2>
              <p className="text-[11px] text-slate-400">
                Pokédex Imperial en 3 Tomos · Orden Eurocéntrico (Galar → Hoenn)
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
            className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'fauna'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            I. Fauna Imperial
          </button>
          <button
            onClick={() => setTome('mythic')}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'mythic'
                ? 'bg-purple-400 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            II. Códice Mítico
          </button>
          <button
            onClick={() => setTome('ub')}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tome === 'ub'
                ? 'bg-rose-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            III. Apéndice Negro (UB)
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {tome === 'fauna' && (
            <>
              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs text-amber-100">
                <p className="font-bold">Jerarquía Taxonómica de la Corona (Longitud 0° = Palacio de Wyndon):</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {IMPERIAL_REGION_ORDER.map((reg, idx) => (
                    <span
                      key={reg}
                      title={IMPERIAL_REGION_RING_META[reg].crownBias}
                      className="rounded-lg border border-amber-400/30 bg-slate-950/70 px-2 py-0.5 text-[10.5px] font-semibold text-amber-200"
                    >
                      {idx + 1}. {reg}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {Object.values(FEATURED_FAUNA_PROPAGANDA).map((entry) => (
                  <div
                    key={entry.species}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <PokemonSprite species={entry.species} className="h-14 w-14" />
                      <div>
                        <p className="font-display text-sm font-bold text-white">{entry.species}</p>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          {entry.region}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs italic text-slate-300">
                      «{entry.crownPropaganda}»
                    </p>
                    {showMarginNotes && (
                      <div className="mt-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2 text-[11px] text-cyan-200">
                        <span className="font-bold">Nota al margen ({entry.marginAuthor}): </span>
                        {entry.marginNote}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {tome === 'mythic' && (
            <div className="space-y-4">
              {([1, 2, 3, 4, 5] as MythicFolkloreTier[]).map((tierNum) => {
                const meta = MYTHIC_CODEX_TIERS[tierNum];
                const rows = MYTHIC_CODEX_ENTRIES.filter((e) => e.tier === tierNum);
                return (
                  <div
                    key={tierNum}
                    className="rounded-2xl border border-purple-400/25 bg-slate-950/70 p-3.5"
                  >
                    <div className="mb-2.5 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-300" />
                      <h3 className="font-display text-sm font-bold text-purple-200">
                        Escalón {meta.roman} — {meta.title}
                      </h3>
                      <span className="text-[10.5px] text-slate-400">· {meta.subtitle}</span>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {rows.map((e) => (
                        <div
                          key={e.species}
                          className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white">{e.species}</span>
                            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-amber-300">
                              {e.region}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] italic text-slate-400">
                            «{e.crownPropaganda}»
                          </p>
                          <p className="mt-1 text-[11px] text-cyan-200">
                            <span className="font-bold">{e.marginAuthor}:</span> {e.marginNote}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tome === 'ub' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-100">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  Expedientes clasificados — Nivel de Autorización Corona. Cierra las 10 brechas de la Ruta del Exilio para desbloquear a cada Ultraente y su séquito.
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {BLACK_APPENDIX_UB_DOSSIERS.map((ub) => {
                  const cleared = completedSet.has(ub.chapterId);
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
                      <p className="mt-2 text-[11px] text-slate-300">{ub.classifiedLog}</p>
                      <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-amber-200">
                        <Flame className="h-3 w-3 shrink-0" />
                        {ub.gimmickSummary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
