export type UUID = string;

/**
 * MindMarshal coaching voices:
 * - support: Level 1 (warm, encouraging)
 * - command: Level 2 (stern, structured)
 * - enforcement: Level 3 (high-energy drill-sergeant style, clean/safe)
 */
export type CoachMode = 'support' | 'command' | 'enforcement';

export type CoachRole = 'user' | 'coach';

export type CoachMessage = {
  id: UUID;
  role: CoachRole;
  text: string;
  createdAt: number;
  mode: CoachMode;
};

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskStep = {
  id: UUID;
  title: string;
  doneAt?: number; // unix ms
};

export type Task = {
  id: UUID;
  title: string;
  notes?: string;
  priority: TaskPriority;
  createdAt: number;
  dueAt?: number;
  completedAt?: number;
  steps: TaskStep[];
};

export type FocusSession = {
  id: UUID;
  startedAt: number;
  endedAt: number;
  plannedMs: number;
  actualMs: number;
  taskId?: UUID;
  outcome?: 'complete' | 'stopped' | 'interrupted';
};

export type DailyCheckin = {
  dateKey: string; // YYYY-MM-DD (local)
  mood: 1 | 2 | 3 | 4 | 5;
  energy: 1 | 2 | 3 | 4 | 5;
  wins: string[];
  blockers: string[];
  createdAt: number;
};

export type GameKey = 'reaction' | 'stroop' | 'memoryGrid' | 'nBack' | 'goNoGo';

export type GameRun = {
  id: UUID;
  game: GameKey;
  playedAt: number;
  score: number;
  meta?: Record<string, number | string | boolean>;
};

export type AppSettings = {
  coachMode: CoachMode;
  ttsEnabled: boolean;
  hapticsEnabled: boolean;
  reduceMotion: boolean;
};

