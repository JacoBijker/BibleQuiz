import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton, 
  IonIcon 
} from '@ionic/angular/standalone';
import { ConfettiService } from 'src/app/services/confetti.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton, 
    IonIcon
  ],
})
export class HomePage {
  hasCampaignProgress = false; // Will be updated from storage service

  constructor(private router: Router) {}

  navigateToCampaign() {
    this.router.navigate(['/campaign']);
  }
  
  navigateToQuickPlay() {
    this.router.navigate(['/quick-play']);
  }
  
  navigateToSettings() {
    this.router.navigate(['/settings']);
  }
}
