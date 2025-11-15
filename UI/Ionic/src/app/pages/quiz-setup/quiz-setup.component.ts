import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular/standalone';

import { QuestionService } from '../../services/question.service';
import { Difficulty } from '../../model/enum/difficulty';
import { DifficultyOption } from 'src/app/model/difficulty-option';
import { Bibles } from 'src/app/model/const/bibles';

@Component({
  selector: 'app-quiz-setup',
  templateUrl: './quiz-setup.component.html',
  styleUrls: ['./quiz-setup.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ]
})
export class QuizSetupComponent implements OnInit {
  bookId: string = '';
  bookName: string = '';
  selectedDifficulty: Difficulty | null = null;
  
  difficultyOptions: DifficultyOption[] = [
    {
      value: Difficulty.Easy,
      label: 'Easy',
      description: 'Basic knowledge questions with multiple-choice answers',
      icon: 'sunny-outline'
    },
    {
      value: Difficulty.Medium,
      label: 'Medium',
      description: 'More detailed questions about stories and characters',
      icon: 'cloudy-outline'
    },
    {
      value: Difficulty.Hard,
      label: 'Hard',
      description: 'In-depth questions about context, meaning, and connections',
      icon: 'thunderstorm-outline'
    },
    {
      value: Difficulty.Theologian,
      label: 'Theologian',
      description: 'Expert-level questions on theology, interpretations, and historical context',
      icon: 'school-outline'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quizService: QuestionService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.bookId = params['bookId'];
      this.getBookName();
    });
  }

  getBookName() {
    const book = Bibles.Default.books.find(s => s.bookId == this.bookId);
    this.bookName = book?.name || 'Unknown Book';
  }

  selectDifficulty(difficulty: Difficulty) {
    this.selectedDifficulty = difficulty;
  }

  async startQuiz() {
    if (this.selectedDifficulty) {
      // Check if questions are available for this book and difficulty
      const questions = await this.quizService.getQuestionsForBookByDifficulty(
        this.bookId, 
        this.selectedDifficulty
      );
      
      if (questions.length === 0) {
        alert('No questions available for this book and difficulty level yet. Please try another option.');
        return;
      }
      
      this.router.navigate(['/quiz', this.bookId, this.selectedDifficulty]);
    }
  }
}
