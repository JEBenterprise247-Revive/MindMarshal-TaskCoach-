import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    // `shouldShowAlert` is deprecated; keep it for compatibility,
    // but the new API requires banner + list.
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationsReady() {
  try {
    const settings = await Notifications.getPermissionsAsync();
    if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.AUTHORIZED) {
      return true;
    }
    const req = await Notifications.requestPermissionsAsync();
    return !!req.granted || req.ios?.status === Notifications.IosAuthorizationStatus.AUTHORIZED;
  } catch {
    return false;
  }
}

export async function scheduleFocusEndNotification(secondsFromNow: number, title: string, body: string) {
  try {
    const ok = await ensureNotificationsReady();
    if (!ok) return null;
    const id = await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: Math.max(1, Math.floor(secondsFromNow)),
        repeats: false,
      },
    });
    return id;
  } catch {
    return null;
  }
}

export async function cancelNotification(id: string | null | undefined) {
  if (!id) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch {
    // ignore
  }
}

