export interface WorkoutSet {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  date: string;
  createdAt: number;
}

export interface ExerciseList {
  name: string;
  exercises: string[];
}

export type Unit = "kg" | "lbs";
export type ThemeName = "red" | "green" | "yellow" | "blue" | "orange";
export type Locale = "zh" | "en";
export type FileKind = "sqlite" | "json";
export type Gender = "male" | "female";
export type ChartRange = "7" | "14" | "30" | "custom";
export type ChartMode = "weight" | "volume" | "sets";

export interface ThemePack {
  accent: string;
  top: string;
  mid: string;
  bot: string;
  bar: string;
}

export interface DayStat {
  date: string;
  sets: number;
  vol: number;
  best: number;
}

export interface SetIndex {
  byDate: Record<string, WorkoutSet[]>;
  dates: string[];
  first: Record<string, string>;
  history: Record<string, DayStat[]>;
  recent: string[];
  names: string[];
}

export interface ChartPoint {
  keys: string[];
  values: number[];
}

export interface LogOptions {
  openLatest?: boolean;
  time?: boolean;
  desc?: boolean;
  compare?: boolean;
  accordion?: boolean;
}

export interface BodyPart {
  id: string;
  label: string;
}

export interface KeywordHit {
  id: string;
  word: string;
}

export interface MuscleData {
  exercises: Record<string, string[]>;
  keywords: Record<string, string[]>;
}

