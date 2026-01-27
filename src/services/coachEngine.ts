import type { CoachMode } from '../types/models';

export type FocusCoachMoment = 'start' | 'mid' | 'end' | 'resume' | 'pause';

export function getFocusCoachLine(mode: CoachMode, moment: FocusCoachMoment, taskTitle?: string) {
  const subject = taskTitle ? ` for “${taskTitle}”` : '';

  if (mode === 'support') {
    switch (moment) {
      case 'start':
        return `You’ve got this. Just this block${subject}.`;
      case 'mid':
        return `Nice and steady. One small step at a time${subject}.`;
      case 'pause':
        return `Paused. No problem. When you’re ready, we’ll continue${subject}.`;
      case 'resume':
        return `Welcome back. Let’s pick up gently${subject}.`;
      case 'end':
        return `You did it. Take one breath—then choose the next tiny step.`;
    }
  }

  if (mode === 'command') {
    switch (moment) {
      case 'start':
        return `Focus block started${subject}. Execute the next step.`;
      case 'mid':
        return `Stay on task. Next action${subject}.`;
      case 'pause':
        return `Pause acknowledged. Reset and return${subject}.`;
      case 'resume':
        return `Resume. Stay locked in${subject}.`;
      case 'end':
        return `Block complete. Log the result. Choose the next step.`;
    }
  }

  // enforcement
  switch (moment) {
    case 'start':
      return `MOVE! Focus block is live${subject}. Lock in and execute!`;
    case 'mid':
      return `NO DRIFTING! One action. Right now${subject}!`;
    case 'pause':
      return `HOLD! Reset. Then back to work${subject}!`;
    case 'resume':
      return `BACK IN! Eyes forward. Execute${subject}!`;
    case 'end':
      return `DONE! You earned that win. Pick the next target. Go!`;
  }
}

export function getFocusEndNotification(mode: CoachMode, taskTitle?: string) {
  const subject = taskTitle ? `: ${taskTitle}` : '';
  if (mode === 'support') {
    return {
      title: `Focus complete${subject}`,
      body: `You showed up. Take a breath, then choose one small next step.`,
    };
  }
  if (mode === 'command') {
    return {
      title: `Focus complete${subject}`,
      body: `Block complete. Log the result and choose the next step.`,
    };
  }
  return {
    title: `FOCUS COMPLETE${subject ? ` — ${taskTitle}` : ''}`,
    body: `MOVE! Mark the win. Pick the next target. Execute.`,
  };
}

export function getTaskNudgeLine(mode: CoachMode, kind: 'empty' | 'openList' | 'detail') {
  if (mode === 'support') {
    if (kind === 'empty') return `No tasks yet. Add one small, doable thing. I’ll help you break it down.`;
    if (kind === 'openList') return `Keep it gentle. Pick one task and take the first tiny step.`;
    return `Tiny steps win. Add one step you can do in 2–5 minutes.`;
  }
  if (mode === 'command') {
    if (kind === 'empty') return `No tasks. Add the next objective. Keep it specific.`;
    if (kind === 'openList') return `Choose one task. Define the first step. Do it.`;
    return `Break it down. Three steps max. Execute step one.`;
  }
  // enforcement
  if (kind === 'empty') return `NO TASKS? FIX IT. Add your next target. NOW.`;
  if (kind === 'openList') return `LOCK IN. Pick a target. First step. GO.`;
  return `BREAK IT DOWN. ONE STEP. MOVE.`;
}

export type GameCoachMoment = 'start' | 'success' | 'fail' | 'end';

export function getGameCoachLine(mode: CoachMode, moment: GameCoachMoment, gameName: string) {
  if (mode === 'support') {
    switch (moment) {
      case 'start':
        return `Okay. Let’s play ${gameName}. Stay calm and steady.`;
      case 'success':
        return `Nice! That was a win.`;
      case 'fail':
        return `All good. Reset and try again.`;
      case 'end':
        return `Good work. Quick break, then you can go again if you want.`;
    }
  }
  if (mode === 'command') {
    switch (moment) {
      case 'start':
        return `Start ${gameName}. Focus. Precision.`;
      case 'success':
        return `Good. Keep control.`;
      case 'fail':
        return `Reset. Improve the next rep.`;
      case 'end':
        return `Session logged. Decide: repeat or move on.`;
    }
  }
  switch (moment) {
    case 'start':
      return `${gameName}! MOVE FAST. STAY SHARP!`;
    case 'success':
      return `YES! KEEP PUSHING!`;
    case 'fail':
      return `AGAIN! RESET AND GO!`;
    case 'end':
      return `DONE! SCORE LOGGED. NEXT ROUND?`;
  }
}

