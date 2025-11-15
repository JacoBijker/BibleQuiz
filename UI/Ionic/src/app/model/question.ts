import { Difficulty } from "./enum/difficulty";

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  difficulty: Difficulty;
  explanation?: string;
  reference?: string;
}
