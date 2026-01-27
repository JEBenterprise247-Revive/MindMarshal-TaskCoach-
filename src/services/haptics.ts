import * as Haptics from 'expo-haptics';

export async function mmHapticImpact(enabled: boolean, kind: 'light' | 'medium' | 'heavy' = 'medium') {
  if (!enabled) return;
  const style =
    kind === 'light'
      ? Haptics.ImpactFeedbackStyle.Light
      : kind === 'heavy'
        ? Haptics.ImpactFeedbackStyle.Heavy
        : Haptics.ImpactFeedbackStyle.Medium;
  try {
    await Haptics.impactAsync(style);
  } catch {
    // ignore (unsupported device / simulator)
  }
}

export async function mmHapticSuccess(enabled: boolean) {
  if (!enabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // ignore
  }
}

