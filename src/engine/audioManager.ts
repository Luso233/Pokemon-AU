/* ============================================================================
 * AudioManager.ts — Local BGM Player (Bloque 5)
 *   - Loads local .mp3/.ogg files from `public/audio/bgm/<track>`
 *   - Fails completely silently if files are missing (no console spam / crashes)
 *   - Unlocks mobile browser autoplay automatically on first user tap/key
 *   - Supports smooth fade-out, Mute toggle, and persisted volume in localStorage
 * ============================================================================ */

const STORAGE_KEY_MUTE = 'galar-crown-audio-muted-v1';
const STORAGE_KEY_VOL = 'galar-crown-audio-vol-v1';

class BgmAudioManager {
  private audio: HTMLAudioElement | null = null;
  private currentTrack: string | null = null;
  private pendingTrack: string | null = null;
  private unlocked = false;
  private muted = false;
  private volume = 0.45;
  private listeners = new Set<() => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = localStorage.getItem(STORAGE_KEY_MUTE) === '1';
        const savedVol = Number(localStorage.getItem(STORAGE_KEY_VOL));
        if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
          this.volume = savedVol;
        }
      } catch {
        // ignore storage errors
      }
      const unlockHandler = () => {
        this.unlocked = true;
        if (this.pendingTrack && !this.muted) {
          const track = this.pendingTrack;
          this.pendingTrack = null;
          this.playTrack(track);
        }
        window.removeEventListener('pointerdown', unlockHandler);
        window.removeEventListener('keydown', unlockHandler);
      };
      window.addEventListener('pointerdown', unlockHandler, { passive: true });
      window.addEventListener('keydown', unlockHandler, { passive: true });
    }
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn());
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getCurrentTrack(): string | null {
    return this.currentTrack;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(STORAGE_KEY_MUTE, this.muted ? '1' : '0');
    } catch {
      // ignore
    }
    if (this.audio) {
      this.audio.muted = this.muted;
      if (!this.muted && this.currentTrack) {
        this.audio.play().catch(() => {});
      }
    }
    this.notify();
    return this.muted;
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    try {
      localStorage.setItem(STORAGE_KEY_VOL, String(this.volume));
    } catch {
      // ignore
    }
    if (this.audio) {
      this.audio.volume = this.volume;
    }
    this.notify();
  }

  public playTrack(trackFile?: string | null): void {
    if (typeof window === 'undefined' || !trackFile) return;
    if (this.currentTrack === trackFile && this.audio && !this.audio.paused) {
      return;
    }
    this.currentTrack = trackFile;
    if (!this.unlocked) {
      this.pendingTrack = trackFile;
    }

    const base =
      (typeof import.meta !== 'undefined' &&
        (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
      '/';
    const url = `${base}audio/bgm/${trackFile}`;

    try {
      if (this.audio) {
        this.audio.pause();
        this.audio.src = '';
      }
      const el = new Audio(url);
      el.loop = true;
      el.volume = this.volume;
      el.muted = this.muted;
      el.onerror = () => {
        // Silent fail when local audio file isn't provided yet
      };
      this.audio = el;
      if (!this.muted) {
        el.play().catch(() => {
          // Autoplay blocked until next user gesture — will resume automatically
          this.pendingTrack = trackFile;
        });
      }
      this.notify();
    } catch {
      // Silent fail in headless/test environments
    }
  }

  public fadeOutAndStop(durationMs = 450): void {
    if (!this.audio) return;
    const el = this.audio;
    const startVol = el.volume;
    const steps = 10;
    let step = 0;
    const timer = window.setInterval(() => {
      step++;
      el.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        window.clearInterval(timer);
        el.pause();
        el.volume = this.volume;
      }
    }, Math.max(15, Math.floor(durationMs / steps)));
    this.currentTrack = null;
    this.notify();
  }
}

export const audioManager = new BgmAudioManager();
