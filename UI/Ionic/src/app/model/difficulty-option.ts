import { Difficulty } from "./enum/difficulty";

export interface DifficultyOption {
  value: Difficulty;
  label: string;
  description: string;
  icon: string;
}