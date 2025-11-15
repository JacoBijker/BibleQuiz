import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { AudioService } from './services/audio.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private audioService: AudioService) {}

  ngOnInit() {
    this.loadFonts();
    this.preloadAudioFiles();
    this.forceLightMode();
  }

  loadFonts() {
    // Add Google Fonts for serif and sans-serif
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);

    // Set CSS variables for the fonts
    document.documentElement.style.setProperty('--bible-quiz-serif-font', '"Merriweather", Georgia, serif');
    document.documentElement.style.setProperty('--bible-quiz-sans-font', '"Open Sans", Helvetica, Arial, sans-serif');
  }

  preloadAudioFiles() {
    // Preload sound effects
    this.audioService.preloadAudio('correct', 'assets/sounds/correct.mp3');
    this.audioService.preloadAudio('incorrect', 'assets/sounds/incorrect.mp3');
  }

  forceLightMode() {
    // Force light mode by adding a class to the body
    document.body.classList.add('ion-color-light');
    // Ensure dark mode is never applied
    document.body.classList.remove('dark');
    // Set data-theme attribute to light
    document.documentElement.setAttribute('data-theme', 'light');
  }
}
