import React, { useEffect, useState } from 'react';
import { Palette, RotateCcw, Sliders, Sparkles, Type, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { audioManager } from '../engine/audioManager';
import {
  DEFAULT_GAME_SETTINGS,
  type BattleAnimSpeed,
  type GameSettings,
  type UiFrameStyle,
  type UiTextScale,
  type UiThemePreset,
  type VnTextSpeed,
} from '../engine/gameSettings';

interface GameSettingsModalProps {
  open: boolean;
  settings: GameSettings;
  onChange: (next: GameSettings) => void;
  onClose: () => void;
}

const BATTLE_SPEED_OPTIONS: Array<{
  id: BattleAnimSpeed;
  label: string;
  desc: string;
}> = [
  { id: 'cinematic', label: 'Cinematográfico (XD)', desc: 'Anuncio, bailecito y daño uno por uno' },
  { id: 'normal', label: 'Normal', desc: 'Ritmo equilibrado estilo portátil' },
  { id: 'fast', label: 'Rápido', desc: 'Animaciones ágiles para farmear' },
  { id: 'instant', label: 'Instantáneo', desc: 'Sin animaciones (estilo Showdown)' },
];

const VN_SPEED_OPTIONS: Array<{ id: VnTextSpeed; label: string }> = [
  { id: 'slow', label: 'Lenta' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Rápida' },
  { id: 'instant', label: 'Instantánea' },
];

const THEME_OPTIONS: Array<{
  id: UiThemePreset;
  label: string;
  swatch: string;
  accent: string;
}> = [
  { id: 'royal-gold', label: 'Corona Real', swatch: '#070b14', accent: '#f59e0b' },
  { id: 'orre-shadow', label: 'Orre Sombrío', swatch: '#0d0718', accent: '#a855f7' },
  { id: 'hoenn-emerald', label: 'Esmeralda', swatch: '#061210', accent: '#10b981' },
  { id: 'wyndon-crimson', label: 'Carmesí', swatch: '#14080c', accent: '#ef4444' },
  { id: 'classic-gba', label: 'Clásico GBA', swatch: '#091426', accent: '#38bdf8' },
];

const FRAME_OPTIONS: Array<{ id: UiFrameStyle; label: string; preview: string }> = [
  { id: 'modern', label: 'Moderno Cristal', preview: 'Bordes suaves translúcidos' },
  { id: 'rpg-classic', label: 'Marco RPG Clásico', preview: 'Doble borde retro estilo consola' },
  { id: 'royal-ornate', label: 'Dorado Real', preview: 'Ribete dorado de gala' },
  { id: 'minimal', label: 'Minimalista', preview: 'Líneas limpias sin adorno' },
];

const TEXT_SCALE_OPTIONS: Array<{ id: UiTextScale; label: string }> = [
  { id: 'compact', label: 'Compacto' },
  { id: 'normal', label: 'Normal' },
  { id: 'large', label: 'Grande' },
];

export const GameSettingsModal: React.FC<GameSettingsModalProps> = ({
  open,
  settings,
  onChange,
  onClose,
}) => {
  const [bgmVolume, setBgmVolume] = useState<number>(() => audioManager.getVolume());
  const [bgmMuted, setBgmMuted] = useState<boolean>(() => audioManager.isMuted());

  useEffect(() => {
    return audioManager.subscribe(() => {
      setBgmVolume(audioManager.getVolume());
      setBgmMuted(audioManager.isMuted());
    });
  }, []);

  if (!open) return null;

  const patch = (partial: Partial<GameSettings>) => {
    onChange({ ...settings, ...partial });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="ui-panel relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-amber-400/35 bg-slate-950/95 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <Sliders className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold tracking-wide text-amber-100">
                Configuración del Juego
              </h2>
              <p className="text-[11px] text-slate-400">
                Animaciones, velocidad de texto, colores y marcos de interfaz
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar configuración"
            className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:border-slate-500 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* 0. Audio / BGM Volume */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {bgmMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                Música (BGM)
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code text-[11px] font-bold text-slate-300">
                  {bgmMuted ? 'Silenciada' : `${Math.round(bgmVolume * 100)}%`}
                </span>
                <button
                  type="button"
                  onClick={() => audioManager.toggleMute()}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-[10.5px] font-bold text-slate-200 hover:border-amber-400/50 cursor-pointer"
                >
                  {bgmMuted ? '🔇 Activar' : '🔊 Silenciar'}
                </button>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(bgmVolume * 100)}
              onChange={(e) => {
                const v = Number(e.target.value) / 100;
                audioManager.setVolume(v);
                if (v > 0 && bgmMuted) {
                  audioManager.toggleMute();
                }
              }}
              aria-label="Volumen de música"
              className="h-2 w-full cursor-pointer accent-amber-400"
            />
          </section>

          {/* 1. Battle Animation Speed */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Zap className="h-3.5 w-3.5" />
              Velocidad de Combate y Animaciones
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {BATTLE_SPEED_OPTIONS.map((opt) => {
                const active = settings.battleAnimSpeed === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => patch({ battleAnimSpeed: opt.id })}
                    className={`rounded-2xl border p-2.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-amber-400 bg-amber-500/15 text-amber-100 shadow-md shadow-amber-500/10'
                        : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{opt.label}</div>
                    <div className="mt-0.5 text-[10.5px] text-slate-400">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Text Speed & Scale */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                <Type className="h-3.5 w-3.5" />
                Velocidad de Texto (VN)
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {VN_SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => patch({ vnTextSpeed: opt.id })}
                    className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold transition cursor-pointer ${
                      settings.vnTextSpeed === opt.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                        : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                <Type className="h-3.5 w-3.5" />
                Tamaño de Texto
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {TEXT_SCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => patch({ textScale: opt.id })}
                    className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition cursor-pointer ${
                      settings.textScale === opt.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                        : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. UI Theme Colors */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-300">
              <Palette className="h-3.5 w-3.5" />
              Paleta de Colores de la Interfaz
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {THEME_OPTIONS.map((th) => {
                const active = settings.uiTheme === th.id;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => patch({ uiTheme: th.id })}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                      active
                        ? 'border-amber-400 bg-amber-500/15 text-white'
                        : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-full border-2"
                      style={{ backgroundColor: th.swatch, borderColor: th.accent }}
                    />
                    <span className="text-[11px] font-bold">{th.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. UI Frame / Border Style */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Estilo de Marcos y Bordes
            </div>
            <div className="grid grid-cols-2 gap-2">
              {FRAME_OPTIONS.map((fr) => {
                const active = settings.uiFrameStyle === fr.id;
                return (
                  <button
                    key={fr.id}
                    type="button"
                    onClick={() => patch({ uiFrameStyle: fr.id })}
                    className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                        : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="text-[11.5px] font-extrabold">{fr.label}</div>
                    <div className="text-[10px] text-slate-400">{fr.preview}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. Minor toggles */}
          <section className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => patch({ showDamagePopups: !settings.showDamagePopups })}
              className={`rounded-xl border px-3 py-2 text-[11px] font-bold transition cursor-pointer ${
                settings.showDamagePopups
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              {settings.showDamagePopups ? '✓' : '✕'} Pop-ups de daño y fuego amigo
            </button>
            <button
              type="button"
              onClick={() => patch({ autoScrollLog: !settings.autoScrollLog })}
              className={`rounded-xl border px-3 py-2 text-[11px] font-bold transition cursor-pointer ${
                settings.autoScrollLog
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              {settings.autoScrollLog ? '✓' : '✕'} Auto-scroll en Registro de Combate
            </button>
          </section>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-800 pt-3.5">
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_GAME_SETTINGS })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-[11px] font-bold text-slate-300 hover:border-slate-500 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar defaults
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 cursor-pointer"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
};
