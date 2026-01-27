import * as Speech from 'expo-speech';

export function mmSpeak(enabled: boolean, text: string) {
  if (!enabled) return;
  try {
    Speech.stop();
    Speech.speak(text, { rate: 0.95, pitch: 1.0 });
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

