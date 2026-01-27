import type { CoachMode } from '../types/models';

export type FocusCoachMoment = 'start' | 'mid' | 'end' | 'resume' | 'pause';

export function getFocusCoachLine(mode: CoachMode, moment: FocusCoachMoment, taskTitle?: string) {
  const subject = taskTitle ? ` on “${taskTitle}”` : '';

  if (mode === 'drill') {
    switch (moment) {
      case 'start':
        return `Timer is live. No negotiations. Execute${subject}.`;
      case 'mid':
        return `Stay in the lane. Next tiny action${subject}.`;
      case 'pause':
        return `Paused. Breathe. Return with intent${subject}.`;
      case 'resume':
        return `Back in. Eyes up. Continue${subject}.`;
      case 'end':
        return `Session complete. Log the win. Decide the next step.`;
    }
  }

  if (mode === 'analyst') {
    switch (moment) {
      case 'start':
        return `Starting a focus block${subject}. Keep scope small and measurable.`;
      case 'mid':
        return `Check: are you doing the smallest viable step${subject}? If not, reduce the step.`;
      case 'pause':
        return `Paused. Identify the blocker, then choose one micro‑action to restart${subject}.`;
      case 'resume':
        return `Resuming. Aim for steady progress${subject}.`;
      case 'end':
        return `Completed. Quick review: what worked, what to adjust next time?`;
    }
  }

  // warm (default)
  switch (moment) {
    case 'start':
      return `Okay. Just this block${subject}. You don’t have to finish everything—just show up.`;
    case 'mid':
      return `You’re doing it. Keep it gentle: one step at a time${subject}.`;
    case 'pause':
      return `Paused. That’s okay. Let’s come back when you’re ready${subject}.`;
    case 'resume':
      return `Welcome back. Small progress counts${subject}.`;
    case 'end':
      return `Nice work. Take a breath—then choose your next tiny step.`;
  }
}

