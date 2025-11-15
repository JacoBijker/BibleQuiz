import { Injectable } from '@angular/core';
import { Difficulty } from '../model/enum/difficulty';
import { Question } from '../model/question';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private questionsCache: Map<string, Question[]> = new Map();
  private loadingPromises: Map<string, Promise<Question[]>> = new Map();

  constructor() { }

  getQuestionsForBook(bookId: string): Promise<Question[]> {
    if (this.questionsCache.has(bookId)) {
      return Promise.resolve(this.questionsCache.get(bookId) || []);
    }

    if (this.loadingPromises.has(bookId)) {
      return this.loadingPromises.get(bookId)!;
    }

    const loadPromise = this.loadQuestionsForBook(bookId)
      .then(questions => {
        this.questionsCache.set(bookId, questions);
        this.loadingPromises.delete(bookId);
        return questions;
      })
      .catch(error => {
        console.error(`Error loading questions for ${bookId}:`, error);
        this.loadingPromises.delete(bookId);
        return [];
      });

    this.loadingPromises.set(bookId, loadPromise);
    return loadPromise;
  }

  /**
   * Loads questions from a file
   */
  private async loadQuestionsForBook(bookId: string): Promise<Question[]> {
    const easyUrl = `assets/data/questions/${bookId}-easy.json`;
    const mediumUrl = `assets/data/questions/${bookId}-medium.json`;
    const hardUrl = `assets/data/questions/${bookId}-hard.json`;
    const theologianUrl = `assets/data/questions/${bookId}-theologian.json`;

    const fetchWithFallback = async (url: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          return { questions: [] };
        }
        return await response.json();
      } catch (error) {
        console.error(`Error fetching ${url}:`, error);
        return { questions: [] };
      }
    };

    const [easyResponse, mediumResponse, hardResponse, theologianResponse] = await Promise.all([
      fetchWithFallback(easyUrl),
      fetchWithFallback(mediumUrl),
      fetchWithFallback(hardUrl),
      fetchWithFallback(theologianUrl)
    ]);

    const questions: Question[] = [];

    if (easyResponse && easyResponse.questions) {
      questions.push(...easyResponse.questions);
    }

    if (mediumResponse && mediumResponse.questions) {
      questions.push(...mediumResponse.questions);
    }

    if (hardResponse && hardResponse.questions) {
      questions.push(...hardResponse.questions);
    }

    if (theologianResponse && theologianResponse.questions) {
      questions.push(...theologianResponse.questions);
    }

    console.log(`Loaded ${questions.length} questions for ${bookId} from difficulty files`);
    return questions;
  }

  async getQuestionsFromFile(bookId: string, difficulty: Difficulty): Promise<Question[]> {
    const url = `assets/data/questions/${bookId}-${difficulty}.json`;
    console.log(`Fetching questions from ${url}`);
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        console.log(`No questions found for ${bookId} with difficulty ${difficulty}`);
        return [];
      }
      const data = await response.json();
      const questions = data?.questions || [];
      console.log(`Loaded ${questions.length} ${difficulty} questions for ${bookId}`);
      
      return questions;
    } catch (error) {
      console.error(`Error loading questions for ${bookId} with difficulty ${difficulty}:`, error);
      return [];
    }
  }

  async getRandomQuestions(bookId: string, difficulty: Difficulty, count: number = 10): Promise<Question[]> {
    const questions = await this.getQuestionsForBookByDifficulty(bookId, difficulty);

    if (questions.length <= count) {
      return [...questions]; // Return all questions if we don't have enough
    }

    // Shuffle and select random questions
    const shuffled = this.shuffleArray(questions);
    const selectedQuestions = shuffled.slice(0, count);

    return selectedQuestions;
  }

  async getQuestionsForBookByDifficulty(bookId: string, difficulty: Difficulty): Promise<Question[]> {
    return this.getQuestionsFromFile(bookId, difficulty);
  }

  private shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

}
