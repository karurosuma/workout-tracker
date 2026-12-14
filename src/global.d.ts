interface WorkoutSet {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  date: string;
  createdAt: number;
}

interface ExerciseList {
  name: string;
  exercises: string[];
}

type Unit = "kg" | "lbs";
type ThemeName = "red" | "green" | "yellow" | "blue" | "orange";
type Locale = "zh" | "en";
type FileKind = "sqlite" | "json";
type Gender = "male" | "female";
type ChartRange = "7" | "14" | "30" | "custom";
type ChartMode = "weight" | "volume" | "sets";

interface ThemePack {
  accent: string;
  top: string;
  mid: string;
  bot: string;
  bar: string;
}

interface DayStat {
  date: string;
  sets: number;
  vol: number;
  best: number;
}

interface SetIndex {
  byDate: Record<string, WorkoutSet[]>;
  dates: string[];
  first: Record<string, string>;
  history: Record<string, DayStat[]>;
  recent: string[];
  names: string[];
}

interface MuscleData {
  exercises: Record<string, string[]>;
  keywords: Record<string, string[]>;
}

interface HtmlWithValue {
  value: string;
  placeholder: string;
  files?: FileList;
  hidden: boolean;
}

interface HTMLElement extends HtmlWithValue {}
interface Element extends HtmlWithValue {
  style: CSSStyleDeclaration;
}

interface EventTarget {
  closest(selector: string): Element | null;
  matches(selector: string): boolean;
  tagName: string;
  value: string;
  classList: DOMTokenList;
  contains(node: Node | null): boolean;
}

interface Function {
  cache?: any;
  token?: unknown;
}

interface Window {
  __li?: number;
}

declare const ApexCharts: new (el: Element, options: unknown) => {
  render: () => Promise<void>;
  destroy: () => void;
  resize: () => void;
};

declare function initSqlJs(config?: { locateFile?: (file: string) => string }): Promise<{
  Database: new (data?: ArrayBuffer | ArrayLike<number>) => SqlDatabase;
}>;

interface SqlDatabase {
  run: (sql: string, params?: unknown[]) => void;
  prepare: (sql: string) => {
    step: () => boolean;
    getAsObject: () => Record<string, unknown>;
    free: () => void;
    run: (params?: unknown[]) => void;
  };
  export: () => Uint8Array;
}

declare function viewDate(): string;
declare function sessionIndex(sets?: unknown): unknown;
declare function previousFromIndex(index?: unknown, name?: unknown, day?: unknown): { volume?: number; sets?: number } | null;
declare function volumeChangePct(next?: unknown, prev?: unknown): number;
declare function round1(n?: unknown): number;
declare function formatVolume(n?: unknown): string;
declare const chartInstances: { push: (chart: unknown) => void };
declare function destroyCharts(): void;
declare let todayDirty: boolean;
