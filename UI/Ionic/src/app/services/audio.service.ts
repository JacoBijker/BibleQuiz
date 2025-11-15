import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private audioMap: Map<string, HTMLAudioElement> = new Map();
  private _soundEnabled: boolean = true;
  private _volume: number = 0.3; // Default volume level (30%)

  constructor() {
    this.loadSoundSettings();
  }

  private loadSoundSettings() {
    const storedSettings = localStorage.getItem('bible-quiz-settings');
    if (storedSettings) {
      const settings = JSON.parse(storedSettings);
      this._volume = settings.volume ?? 0.3;
      // Sound is enabled if volume > 0
      this._soundEnabled = this._volume > 0;
    }
  }

  public get soundEnabled(): boolean {
    return this._soundEnabled;
  }

  public set soundEnabled(value: boolean) {
    this._soundEnabled = value;
    // No need to save to localStorage as this is handled by the settings component
  }
  
  public get volume(): number {
    return this._volume;
  }
  
  public set volume(value: number) {
    this._volume = value;
    // Update all preloaded audio elements with the new volume
    this.audioMap.forEach(audio => {
      audio.volume = this._volume;
    });
  }

  /**
   * Preloads an audio file for later use
   */
  preloadAudio(key: string, url: string): void {
    const audio = new Audio(url);
    audio.load();
    this.audioMap.set(key, audio);
  }

  /**
   * Plays an audio file if sound is enabled
   */
  play(key: string): void {
    if (!this._soundEnabled || this._volume <= 0) return;

    const audio = this.audioMap.get(key);
    if (audio) {
      // Clone the audio to allow multiple overlapping plays
      const clonedAudio = audio.cloneNode() as HTMLAudioElement;
      clonedAudio.volume = this._volume; // Apply current volume setting
      clonedAudio.play().catch(err => console.error('Error playing audio:', err));
    } else {
      console.warn(`Audio not found for key: ${key}`);
    }
  }

  /**
   * Plays an audio file with zero volume to warm up the audio system
   * This helps eliminate delay on first actual play
   */
  playWithNoVolume(key: string): void {
    const audio = this.audioMap.get(key);
    if (audio) {
      // Clone the audio to prevent modifying the original
      const clonedAudio = audio.cloneNode() as HTMLAudioElement;
      clonedAudio.volume = 0; // Set volume to 0 so it's silent
      clonedAudio.play().catch(err => console.error('Error warming up audio:', err));
    }
  }
}
