import type { CoachMode, Task } from '../types/models';

type CoachContext = {
  mode: CoachMode;
  openTasks: Task[];
  streakDays: number;
};

function topTaskTitle(openTasks: Task[]) {
  if (openTasks.length === 0) return undefined;
  return openTasks[0]?.title;
}

function normalize(text: string) {
  return text.trim().toLowerCase();
}

export function generateCoachReply(ctx: CoachContext, userText: string) {
  const text = normalize(userText);
  const suggestedTask = topTaskTitle(ctx.openTasks);

  const hasHelp = text.includes('help') || text === 'h' || text === '?';
  const hasOverwhelm = text.includes('overwhelm') || text.includes("can't") || text.includes('cant') || text.includes('stuck');
  const hasPlan = text.includes('plan') || text.includes('what should i do') || text.includes('next');
  const hasBreakdown = text.includes('break') || text.includes('steps') || text.includes('chunk');
  const hasFocus = text.includes('focus') || text.includes('timer') || text.includes('pomodoro');

  const openerWarm =
    ctx.streakDays > 0 ? `Streak: ${ctx.streakDays} day${ctx.streakDays === 1 ? '' : 's'}. ` : '';

  if (!text || hasHelp) {
    if (ctx.mode === 'enforcement') {
      return `LEVEL 3 CHECK‑IN. What’s the target for the next 15 minutes?${suggestedTask ? ` START WITH “${suggestedTask}”.` : ''}`;
    }
    if (ctx.mode === 'command') {
      return `State the objective and the next step. How many minutes do you have?`;
    }
    return `${openerWarm}Tell me what you want to do next, and what’s making it hard. We’ll make it small and doable.`;
  }

  if (hasOverwhelm) {
    if (ctx.mode === 'enforcement') {
      return `NO SPIRALING. PICK ONE TARGET. SIX WORDS. GO.`;
    }
    if (ctx.mode === 'command') {
      return `Reduce scope. Define “done” for 10 minutes. What’s the smallest deliverable?`;
    }
    return `That makes sense. Let’s shrink the target. What’s one tiny step you can do in 5 minutes?`;
  }

  if (hasBreakdown) {
    if (ctx.openTasks.length === 0) {
      return `Add a task first (one sentence). Then I’ll break it into 3–5 tiny steps.`;
    }
    if (ctx.mode === 'enforcement') {
      return `BREAKDOWN TIME. OPEN THE TASK. WRITE 3 MICRO‑STEPS. EXECUTE STEP 1. NOW.${suggestedTask ? ` TARGET: “${suggestedTask}”.` : ''}`;
    }
    if (ctx.mode === 'command') {
      return `Pick one task. I’ll output 3 steps. Which task are we breaking down?`;
    }
    return `Sure. Pick one task and we’ll make it gentle and tiny. Which task should we break down?`;
  }

  if (hasFocus) {
    if (ctx.mode === 'enforcement') return `FOCUS TIMER. 15 MINUTES. NO DRIFTING. MOVE.`;
    if (ctx.mode === 'command') return `Start a 15–25 minute block. When it ends: log the result.`;
    return `Let’s do a short focus block. 15 minutes is plenty. Start it, and I’ll check in halfway.`;
  }

  if (hasPlan) {
    if (ctx.mode === 'enforcement') {
      return `PLAN: PICK ONE TARGET. SET 15. EXECUTE STEP ONE. TYPE: “TARGET: ___”.`;
    }
    if (ctx.mode === 'command') {
      return `Plan: 2m setup → 15m execute → 2m log. What’s the task and minutes available?`;
    }
    return `Let’s choose one priority and keep it kind. What’s the one thing that would make today feel “moved forward”?`;
  }

  // default: echo + redirect to next micro action
  if (ctx.mode === 'enforcement') {
    return `ACKNOWLEDGED. NEXT ACTION: ONE PHYSICAL STEP. RIGHT NOW.`;
  }
  if (ctx.mode === 'command') {
    return `Understood. Name the next physical action. Keep it under 10 minutes.`;
  }
  return `I hear you. What’s the tiniest next step you can do in the next 5 minutes?`;
}

