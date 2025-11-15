import { Injectable } from '@angular/core';
import { Bibles } from '../model/const/bibles';

// Define types for our progress tracking
export interface BookProgress {
  [key: string]: number; // Difficulty -> correct answers count
}

export interface BibleProgress {
  [key: string]: BookProgress; // BookId -> { difficulty -> count }
}

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private readonly STORAGE_KEY = 'bible-quiz-progress';
  public Progress: BibleProgress = {};

  constructor() {
    this.loadProgress();
  }

  private loadProgress(): void {
    const savedData = localStorage.getItem(this.STORAGE_KEY);
    if (savedData) {
      try {
        this.Progress = JSON.parse(savedData);
      } catch (e) {
        console.error('Error parsing progress data', e);
        this.Progress = {};
      }
    }

    Bibles.Default.books.forEach(book => {
      if (!this.Progress[book.bookId]) {
        this.Progress[book.bookId] = {};
      }
    });
  }

  public saveProgress(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.Progress));
  }

  public reset(): void {
    Bibles.Default.books.forEach(book => {
      this.Progress[book.bookId] = {};
    });
    this.saveProgress();
  }
}
