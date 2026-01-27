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
    if (ctx.mode === 'drill') {
      return `State the mission: what are you doing in the next 15 minutes?${suggestedTask ? ` Start with “${suggestedTask}”.` : ''}`;
    }
    if (ctx.mode === 'analyst') {
      return `${openerWarm}Give me: (1) your goal, (2) your blocker, (3) your available minutes. I’ll output a small plan.`;
    }
    return `${openerWarm}Tell me what you want to do right now, and what’s making it hard. I’ll keep it small and doable.`;
  }

  if (hasOverwhelm) {
    if (ctx.mode === 'drill') {
      return `Overwhelm is noise. Pick ONE: the smallest next action. Type it in 6 words or less.`;
    }
    if (ctx.mode === 'analyst') {
      return `Let’s reduce scope. Choose one task, define “done” for the next 10 minutes, then we start. What’s the smallest deliverable?`;
    }
    return `That feeling makes sense. Let’s shrink the target: what’s one tiny step you can do in 5 minutes?`;
  }

  if (hasBreakdown) {
    if (ctx.openTasks.length === 0) {
      return `Add a task first (one sentence). Then I’ll break it into 3–5 tiny steps.`;
    }
    if (ctx.mode === 'drill') {
      return `Breakdown protocol: open the task, write 3 micro‑steps, execute step 1. Pick a task now.${suggestedTask ? ` I recommend “${suggestedTask}”.` : ''}`;
    }
    if (ctx.mode === 'analyst') {
      return `Pick one task and I’ll generate steps: “prep”, “do”, “finish”, with a clear next action. Which task are we breaking down?`;
    }
    return `Sure. Pick one task and we’ll make it gentle and tiny. Which task should we break down?`;
  }

  if (hasFocus) {
    if (ctx.mode === 'drill') return `Good. Start a 15-minute focus block. No distractions. Report back with a result.`;
    if (ctx.mode === 'analyst') return `Start a 15–25 minute block, then do a 60-second review. Want 15 or 25?`;
    return `Let’s do a short focus block. 15 minutes is plenty. Start it, and I’ll check in halfway.`;
  }

  if (hasPlan) {
    if (ctx.mode === 'drill') {
      return `Plan: pick ONE task, set timer 15, do the first step. Type: “I choose ___”.`;
    }
    if (ctx.mode === 'analyst') {
      return `Plan template: 10m setup → 15m execute → 2m log result. What’s the task and how many minutes do you have?`;
    }
    return `Let’s choose one priority and keep it kind. What’s the one thing that would make today feel “moved forward”?`;
  }

  // default: echo + redirect to next micro action
  if (ctx.mode === 'drill') {
    return `Acknowledged. Next: name the single next physical action. Example: “Open doc and write 3 bullets.”`;
  }
  if (ctx.mode === 'analyst') {
    return `Got it. What’s the smallest measurable step you can complete next? Keep it under 10 minutes.`;
  }
  return `I hear you. Let’s pick the tiniest next step—what can you do in the next 5 minutes?`;
}

