import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonBackButton,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonModal,
  IonRange,
} from '@ionic/angular/standalone';
import { AudioService } from '../../services/audio.service';
import { addIcons } from 'ionicons';
import { informationCircleOutline, closeOutline, volumeHighOutline, volumeMuteOutline } from 'ionicons/icons';
import { ProgressService } from 'src/app/services/progress.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonBackButton,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonModal,
    IonRange,
  ]
})
export class SettingsComponent implements OnInit {
  volume: number = 0.3; // 30% volume level
  bibleVersion: string = 'KJV';
  notificationsEnabled: boolean = false;
  isAttributionModalOpen: boolean = false;
  
  bibleVersions = [
    { value: 'KJV', label: 'King James Version' },
    { value: 'NIV', label: 'New International Version' },
    { value: 'ESV', label: 'English Standard Version' },
    { value: 'NASB', label: 'New American Standard Bible' },
    { value: 'NLT', label: 'New Living Translation' }
  ];

  constructor(private audioService: AudioService, private progressService: ProgressService) {
    addIcons({ 
      informationCircleOutline, 
      closeOutline, 
      volumeHighOutline, 
      volumeMuteOutline 
    });
  }

  ngOnInit() {
    this.loadSettings();
  }

  loadSettings() {
    // In a real app, this would load from storage service
    const storedSettings = localStorage.getItem('bible-quiz-settings');
    if (storedSettings) {
      const settings = JSON.parse(storedSettings);
      this.volume = settings.volume ?? 0.3;
      this.bibleVersion = settings.bibleVersion || 'KJV';
      this.notificationsEnabled = settings.notificationsEnabled || false;
    }
  }

  saveSettings() {
    // In a real app, this would save to storage service
    const settings = {
      volume: this.volume,
      bibleVersion: this.bibleVersion,
      notificationsEnabled: this.notificationsEnabled
    };
    
    localStorage.setItem('bible-quiz-settings', JSON.stringify(settings));
  }

  resetProgress() {
    // In a real app, this would clear all progress data
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      this.progressService.reset();
      alert('Progress has been reset.');
    }
  }

  updateSetting() {
    this.saveSettings();
    
    // Update audio service with latest volume setting
    this.audioService.volume = this.volume;
    
    // Enable or disable sound based on volume level
    this.audioService.soundEnabled = this.volume > 0;
  }

  // Set volume to a specific level (0 for min, 1 for max)
  setVolume(level: number) {
    this.volume = level;
    this.updateSetting();
    this.playTestSound();
  }

  // Play a test sound when user changes volume
  playTestSound() {
    if (this.volume > 0) {
      // Play the "correct" sound as a test sound
      this.audioService.play('correct');
    }
  }

  openAttributionModal() {
    this.isAttributionModalOpen = true;
  }

  closeAttributionModal() {
    this.isAttributionModalOpen = false;
  }
}
