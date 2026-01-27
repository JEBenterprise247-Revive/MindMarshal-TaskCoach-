import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { AppSettings, CoachMessage, CoachMode, DailyCheckin, FocusSession, GameRun, Task, UUID } from '../types/models';
import { toDateKey } from '../utils/dates';
import { createId } from '../utils/ids';
import { mmStorage } from './storage';

type AppState = {
  settings: AppSettings;
  tasks: Task[];
  focusSessions: FocusSession[];
  dailyCheckins: DailyCheckin[];
  gameRuns: GameRun[];
  coachMessages: CoachMessage[];

  // derived
  getOpenTasks(): Task[];
  getTodayCheckin(): DailyCheckin | undefined;
  getStreakDays(): number;

  // settings
  setCoachMode(mode: CoachMode): void;
  setTtsEnabled(enabled: boolean): void;
  setHapticsEnabled(enabled: boolean): void;
  setReduceMotion(enabled: boolean): void;

  // tasks
  addTask(input: { title: string; notes?: string; priority?: Task['priority']; dueAt?: number }): UUID;
  updateTask(id: UUID, patch: Partial<Omit<Task, 'id' | 'createdAt'>>): void;
  toggleTaskComplete(id: UUID): void;
  deleteTask(id: UUID): void;
  addTaskStep(taskId: UUID, title: string): UUID;
  toggleTaskStep(taskId: UUID, stepId: UUID): void;
  deleteTaskStep(taskId: UUID, stepId: UUID): void;

  // focus
  logFocusSession(session: Omit<FocusSession, 'id'>): UUID;

  // tracking
  upsertTodayCheckin(input: Omit<DailyCheckin, 'dateKey' | 'createdAt'>): void;

  // games
  logGameRun(run: Omit<GameRun, 'id' | 'playedAt'> & { playedAt?: number }): UUID;

  // coach
  addCoachMessage(input: Omit<CoachMessage, 'id' | 'createdAt'> & { createdAt?: number }): UUID;
  clearCoachMessages(): void;
};

const defaultSettings: AppSettings = {
  coachMode: 'support',
  ttsEnabled: true,
  hapticsEnabled: true,
  reduceMotion: false,
};

function migrateCoachMode(mode: any): CoachMode {
  if (mode === 'support' || mode === 'command' || mode === 'enforcement') return mode;
  // legacy values
  if (mode === 'warm') return 'support';
  if (mode === 'analyst') return 'command';
  if (mode === 'drill') return 'enforcement';
  return 'support';
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      tasks: [],
      focusSessions: [],
      dailyCheckins: [],
      gameRuns: [],
      coachMessages: [],

      getOpenTasks() {
        return get()
          .tasks.filter((t) => !t.completedAt)
          .sort((a, b) => b.createdAt - a.createdAt);
      },

      getTodayCheckin() {
        const key = toDateKey(Date.now());
        return get().dailyCheckins.find((c) => c.dateKey === key);
      },

      getStreakDays() {
        // Simple streak: consecutive days with a check-in.
        const byKey = new Set(get().dailyCheckins.map((c) => c.dateKey));
        let streak = 0;
        const d = new Date();
        while (true) {
          const key = toDateKey(d.getTime());
          if (!byKey.has(key)) break;
          streak += 1;
          d.setDate(d.getDate() - 1);
        }
        return streak;
      },

      setCoachMode(mode) {
        set((s) => ({ settings: { ...s.settings, coachMode: mode } }));
      },
      setTtsEnabled(enabled) {
        set((s) => ({ settings: { ...s.settings, ttsEnabled: enabled } }));
      },
      setHapticsEnabled(enabled) {
        set((s) => ({ settings: { ...s.settings, hapticsEnabled: enabled } }));
      },
      setReduceMotion(enabled) {
        set((s) => ({ settings: { ...s.settings, reduceMotion: enabled } }));
      },

      addTask(input) {
        const id = createId('task');
        const task: Task = {
          id,
          title: input.title.trim(),
          notes: input.notes?.trim() || undefined,
          priority: input.priority ?? 'medium',
          createdAt: Date.now(),
          dueAt: input.dueAt,
          steps: [],
        };
        set((s) => ({ tasks: [task, ...s.tasks] }));
        return id;
      },

      updateTask(id, patch) {
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        }));
      },

      toggleTaskComplete(id) {
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== id) return t;
            return { ...t, completedAt: t.completedAt ? undefined : Date.now() };
          }),
        }));
      },

      deleteTask(id) {
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
      },

      addTaskStep(taskId, title) {
        const stepId = createId('step');
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== taskId) return t;
            return { ...t, steps: [...t.steps, { id: stepId, title: title.trim() }] };
          }),
        }));
        return stepId;
      },

      toggleTaskStep(taskId, stepId) {
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== taskId) return t;
            return {
              ...t,
              steps: t.steps.map((st) =>
                st.id === stepId ? { ...st, doneAt: st.doneAt ? undefined : Date.now() } : st,
              ),
            };
          }),
        }));
      },

      deleteTaskStep(taskId, stepId) {
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== taskId) return t;
            return { ...t, steps: t.steps.filter((st) => st.id !== stepId) };
          }),
        }));
      },

      logFocusSession(session) {
        const id = createId('focus');
        set((s) => ({ focusSessions: [{ id, ...session }, ...s.focusSessions] }));
        return id;
      },

      upsertTodayCheckin(input) {
        const key = toDateKey(Date.now());
        set((s) => {
          const existingIdx = s.dailyCheckins.findIndex((c) => c.dateKey === key);
          const next: DailyCheckin = { ...input, dateKey: key, createdAt: Date.now() };
          if (existingIdx === -1) return { dailyCheckins: [next, ...s.dailyCheckins] };
          const copy = [...s.dailyCheckins];
          copy[existingIdx] = next;
          return { dailyCheckins: copy };
        });
      },

      logGameRun(run) {
        const id = createId('game');
        set((s) => ({
          gameRuns: [{ id, game: run.game, playedAt: run.playedAt ?? Date.now(), score: run.score, meta: run.meta }, ...s.gameRuns],
        }));
        return id;
      },

      addCoachMessage(input) {
        const id = createId('coach');
        set((s) => ({
          coachMessages: [
            ...s.coachMessages,
            { id, createdAt: input.createdAt ?? Date.now(), role: input.role, text: input.text, mode: input.mode },
          ],
        }));
        return id;
      },

      clearCoachMessages() {
        set({ coachMessages: [] });
      },
    }),
    {
      name: 'mindmarshal_app_v1',
      storage: createJSONStorage(() => mmStorage),
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (!persistedState || typeof persistedState !== 'object') return persistedState;
        if (version >= 2) return persistedState;

        const next = { ...persistedState };
        if (next.settings?.coachMode) {
          next.settings = { ...next.settings, coachMode: migrateCoachMode(next.settings.coachMode) };
        }
        if (Array.isArray(next.coachMessages)) {
          next.coachMessages = next.coachMessages.map((m: any) => ({
            ...m,
            mode: migrateCoachMode(m?.mode),
          }));
        }
        return next;
      },
    },
  ),
);

