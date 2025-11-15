import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons,
  IonBackButton,
  IonIcon,
  IonProgressBar,
  IonToast,
  IonFooter
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, closeCircle } from 'ionicons/icons';
import { ToastController } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { AudioService } from '../../services/audio.service';
import { QuestionService } from 'src/app/services/question.service';
import { Question } from 'src/app/model/question';
import { Difficulty } from 'src/app/model/enum/difficulty';
import { ProgressService } from 'src/app/services/progress.service';
import { ConfettiService } from 'src/app/services/confetti.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    IonBackButton,
    IonIcon,
    IonProgressBar,
    IonFooter
  ]
})
export class QuizComponent implements OnInit {
  bookId: string = '';
  bookName: string = '';
  difficulty: Difficulty = Difficulty.Easy;
  currentQuestionIndex: number = 0;
  selectedAnswer: number | null = null;
  questions: Question[] = [];
  showResult: boolean = false;
  isAnswerSubmitted: boolean = false;
  isCorrectAnswer: boolean = false;
  score: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quizService: QuestionService,
    private audioService: AudioService,
    private toastController: ToastController,
    private progressService: ProgressService,
    private confettiService: ConfettiService
  ) {
    // Add required icons for toasts
    addIcons({
      'checkmark-circle': checkmarkCircle,
      'close-circle': closeCircle
    });
  }

  async ngOnInit() {
    this.bookId = this.route.snapshot.paramMap.get('bookId') as string;
    this.difficulty = this.route.snapshot.paramMap.get('difficulty') as Difficulty;
    await this.getBookName();
    await this.loadQuestions();
    this.preloadSounds();
  }

  preloadSounds() {
    this.audioService.playWithNoVolume('correct');
    this.audioService.playWithNoVolume('incorrect');
  }

  getBookName() {
    this.bookName = this.bookId.charAt(0).toUpperCase() + this.bookId.slice(1);
  }

  async loadQuestions() {
    this.questions = await this.quizService.getQuestionsForBookByDifficulty(
      this.bookId,
      this.difficulty
    );
  }

  getProgress(): number {
    return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
  }

  submitAnswer() {
    if (this.selectedAnswer !== null) {
      this.isAnswerSubmitted = true;
      const currentQuestion = this.questions[this.currentQuestionIndex];
      this.isCorrectAnswer = this.selectedAnswer === currentQuestion.correctAnswerIndex;

      if (this.isCorrectAnswer) {
        this.score++;
        this.audioService.play('correct');
        this.presentToast('Correct!', true, !!currentQuestion.explanation);
        // Automatically proceed to next question only for correct answers

        if (!currentQuestion.explanation) {
          this.nextQuestion();
        }
      } else {
        this.audioService.play('incorrect');
        this.presentToast('Incorrect!', false, true);
        // For incorrect answers, wait for user to click "Next Question" button
      }
    }
  }

  nextQuestion() {
    this.isAnswerSubmitted = false;
    this.selectedAnswer = null;

    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.showResult = true;

      if (this.score === this.questions.length) {
        this.confettiService.shootConfettiCannonAllColors();
      } else if (this.score >= 12) {
        this.confettiService.shootConfettiCannonSilver();
      } else {
        this.confettiService.shootConfettiCannonBronze();
      }

      if (!this.progressService.Progress[this.bookId]) {
        this.progressService.Progress[this.bookId] = {};
      }

      if (this.progressService.Progress[this.bookId][this.difficulty] === undefined ||
        this.progressService.Progress[this.bookId][this.difficulty] < this.score) {
        this.progressService.Progress[this.bookId][this.difficulty] = this.score;
        this.progressService.saveProgress();
      }
    }
  }

  restartQuiz() {
    this.currentQuestionIndex = 0;
    this.selectedAnswer = null;
    this.isAnswerSubmitted = false;
    this.showResult = false;
    this.score = 0;
  }

  returnToMap() {
    this.router.navigate(['/campaign']);
  }

  async presentToast(message: string, isCorrect: boolean, hasFooter: boolean) {
    const toast = await this.toastController.create({
      message: message,
      duration: 1500,
      position: 'bottom',
      cssClass: `quiz-toast${hasFooter ? ' quiz-fix-footer' : ''} custom-toast theme-toast ${isCorrect ? 'toast-correct' : 'toast-incorrect'}`,
    });
    await toast.present();
  }
}
