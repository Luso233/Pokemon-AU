export type BattleAnimSpeed = 'cinematic' | 'normal' | 'fast' | 'instant';
export type VnTextSpeed = 'slow' | 'normal' | 'fast' | 'instant';
export type UiThemePreset =
  | 'royal-gold'
  | 'orre-shadow'
  | 'hoenn-emerald'
  | 'wyndon-crimson'
  | 'classic-gba';
export type UiFrameStyle = 'modern' | 'rpg-classic' | 'royal-ornate' | 'minimal';
export type UiTextScale = 'compact' | 'normal' | 'large';

export interface GameSettings {
  battleAnimSpeed: BattleAnimSpeed;
  vnTextSpeed: VnTextSpeed;
  uiTheme: UiThemePreset;
  uiFrameStyle: UiFrameStyle;
  textScale: UiTextScale;
  showDamagePopups: boolean;
  autoScrollLog: boolean;
}

const STORAGE_KEY = 'crown_of_galar_game_settings_v1';
const SETTINGS_EVENT = 'galar-game-settings-changed';

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  battleAnimSpeed: 'cinematic',
  vnTextSpeed: 'normal',
  uiTheme: 'royal-gold',
  uiFrameStyle: 'modern',
  textScale: 'normal',
  showDamagePopups: true,
  autoScrollLog: true,
};

export function loadGameSettings(): GameSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GAME_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      ...DEFAULT_GAME_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_GAME_SETTINGS };
  }
}

export function applyGameSettingsToDom(settings: GameSettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.uiTheme = settings.uiTheme;
  root.dataset.uiFrame = settings.uiFrameStyle;
  root.dataset.textScale = settings.textScale;
}

export function saveGameSettings(next: GameSettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota issues
  }
  applyGameSettingsToDom(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<GameSettings>(SETTINGS_EVENT, { detail: next }));
  }
}

export function subscribeGameSettings(cb: (settings: GameSettings) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (ev: Event) => {
    const custom = ev as CustomEvent<GameSettings>;
    cb(custom.detail ?? loadGameSettings());
  };
  window.addEventListener(SETTINGS_EVENT, handler);
  return () => window.removeEventListener(SETTINGS_EVENT, handler);
}

/** Milliseconds per character for Visual Novel typewriter effect */
export function getVnCharDelayMs(speed: VnTextSpeed): number {
  switch (speed) {
    case 'slow':
      return 34;
    case 'normal':
      return 18;
    case 'fast':
      return 7;
    case 'instant':
      return 0;
  }
}

/** Playback timing multiplier relative to Pokémon XD Cinematic baseline */
export function getBattleSpeedMultiplier(speed: BattleAnimSpeed): number {
  switch (speed) {
    case 'cinematic':
      return 1.0;
    case 'normal':
      return 0.6;
    case 'fast':
      return 0.34;
    case 'instant':
      return 0;
  }
}
