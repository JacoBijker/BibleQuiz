import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonRadioGroup,
  IonRadio
} from '@ionic/angular/standalone';

type Difficulty = 'easy' | 'medium' | 'hard' | 'theologian';

@Component({
  selector: 'app-quick-play',
  templateUrl: './quick-play.component.html',
  styleUrls: ['./quick-play.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
  ]
})
export class QuickPlayComponent implements OnInit {
  selectedCategory: string = 'mixed';
  selectedDifficulty: Difficulty = 'medium';
  numberOfQuestions: number = 10;
  
  categories = [
    { value: 'old-testament', label: 'Old Testament' },
    { value: 'new-testament', label: 'New Testament' },
    { value: 'gospels', label: 'Gospels' },
    { value: 'epistles', label: 'Epistles' },
    { value: 'prophets', label: 'Prophets' },
    { value: 'mixed', label: 'Mixed (All Categories)' }
  ];
  
  difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
    { value: 'theologian', label: 'Theologian' }
  ];
  
  questionOptions = [
    { value: 5, label: '5 Questions' },
    { value: 10, label: '10 Questions' },
    { value: 15, label: '15 Questions' },
    { value: 20, label: '20 Questions' }
  ];

  constructor(private router: Router) { }

  ngOnInit() {}

  startQuickPlay() {
    // In a full implementation, we would navigate to a quiz with these settings
    // For now, we'll navigate to a similar route structure
    this.router.navigate([
      '/quiz',
      this.selectedCategory,
      this.selectedDifficulty
    ]);
  }
}