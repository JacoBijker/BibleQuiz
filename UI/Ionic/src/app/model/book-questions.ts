import { Question } from "./question";

export interface BookQuestions {
  bookId: string;
  questions: Question[];
}