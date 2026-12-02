import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly isMuted = signal(false);
  private audio?: AudioContext;

  toggleMute(): void {
    this.isMuted.update((value) => !value);
    if (this.isMuted()) void this.audio?.suspend().catch(() => {});
    else this.unlock();
  }

  unlock(): void {
    if (this.isMuted() || typeof AudioContext === 'undefined') return;
    try {
      this.audio ??= new AudioContext();
      if (this.audio.state !== 'running') void this.audio.resume().catch(() => {});
    } catch {
      /* Visual feedback is always available. */
    }
  }

  private tone(frequency: number, delay = 0, duration = 0.12): void {
    if (this.isMuted() || !this.audio || this.audio.state !== 'running') return;
    const start = this.audio.currentTime + delay;
    const oscillator = this.audio.createOscillator();
    const gain = this.audio.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.055, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain).connect(this.audio.destination);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start(start);
    oscillator.stop(start + duration);
  }

  playCorrect(): void {
    this.tone(660);
    this.tone(880, 0.09);
  }
  playWrong(): void {
    this.tone(294);
  }
  playVictory(): void {
    [523, 659, 784].forEach((note, index) => this.tone(note, index * 0.12, 0.18));
  }
}
