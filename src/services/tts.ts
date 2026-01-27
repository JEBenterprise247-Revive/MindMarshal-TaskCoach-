import * as Speech from 'expo-speech';

import type { CoachMode } from '../types/models';

export function mmSpeak(enabled: boolean, text: string, mode: CoachMode = 'support') {
  if (!enabled) return;
  try {
    Speech.stop();
    const voiceStyle =
      mode === 'support'
        ? { rate: 0.93, pitch: 1.08 } // warmer, softer
        : mode === 'command'
          ? { rate: 0.95, pitch: 0.95 } // grounded, steady
          : { rate: 1.05, pitch: 0.9 }; // urgent, fast
    Speech.speak(text, { language: 'en-US', ...voiceStyle });
  } catch {
    // ignore
  }
}

export function mmStopSpeaking() {
  try {
    Speech.stop();
  } catch {
    // ignore
  }
}

