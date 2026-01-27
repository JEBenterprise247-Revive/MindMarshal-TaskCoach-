import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMInput } from '../../components/MMInput';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { useInterval } from '../../hooks/useInterval';
import { getFocusCoachLine, getFocusEndNotification } from '../../services/coachEngine';
import { mmHapticImpact, mmHapticSuccess } from '../../services/haptics';
import { cancelNotification, scheduleFocusEndNotification } from '../../services/notifications';
import { mmSpeak, mmStopSpeaking } from '../../services/tts';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';
import type { UUID } from '../../types/models';
import { clamp, formatMmSs } from '../../utils/time';

export function FocusScreen() {
  const settings = useAppStore((s) => s.settings);
  const openTasks = useAppStore((s) => s.getOpenTasks());
  const logFocusSession = useAppStore((s) => s.logFocusSession);

  const [selectedTaskId, setSelectedTaskId] = useState<UUID | undefined>(undefined);
  const selectedTask = useMemo(
    () => (selectedTaskId ? openTasks.find((t) => t.id === selectedTaskId) : undefined),
    [openTasks, selectedTaskId],
  );

  const [plannedMinutes, setPlannedMinutes] = useState(15);
  const plannedSeconds = clamp(plannedMinutes, 1, 120) * 60;

  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(plannedSeconds);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [accumulatedMs, setAccumulatedMs] = useState(0); // time already spent in prior runs
  const lastRunStartRef = useRef<number | null>(null);
  const notificationIdRef = useRef<string | null>(null);
  const midPromptFiredRef = useRef(false);

  // If the user changes the plan while not running, update the displayed timer.
  useEffect(() => {
    if (isRunning) return;
    setSecondsLeft(plannedSeconds);
  }, [plannedSeconds, isRunning]);

  // Tick.
  useInterval(
    () => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    },
    isRunning ? 1000 : null,
  );

  // End-of-session handling.
  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft > 0) return;

    // complete
    setIsRunning(false);
    mmStopSpeaking();
    void cancelNotification(notificationIdRef.current);
    notificationIdRef.current = null;

    const now = Date.now();
    const runMs = lastRunStartRef.current ? now - lastRunStartRef.current : 0;
    const actualMs = accumulatedMs + Math.max(0, runMs);
    const started = startedAt ?? now - actualMs;

    logFocusSession({
      startedAt: started,
      endedAt: now,
      plannedMs: plannedSeconds * 1000,
      actualMs,
      taskId: selectedTaskId,
      outcome: 'complete',
    });

    setAccumulatedMs(0);
    setStartedAt(null);
    lastRunStartRef.current = null;
    midPromptFiredRef.current = false;

    void mmHapticSuccess(settings.hapticsEnabled);
    const line = getFocusCoachLine(settings.coachMode, 'end', selectedTask?.title);
    mmSpeak(settings.ttsEnabled, line, settings.coachMode);
  }, [
    secondsLeft,
    isRunning,
    accumulatedMs,
    plannedSeconds,
    startedAt,
    selectedTaskId,
    selectedTask?.title,
    logFocusSession,
    settings.coachMode,
    settings.hapticsEnabled,
    settings.ttsEnabled,
  ]);

  // Mid-session gentle cue once.
  useEffect(() => {
    if (!isRunning) return;
    if (midPromptFiredRef.current) return;
    const half = Math.floor(plannedSeconds / 2);
    if (plannedSeconds >= 6 * 60 && secondsLeft === half) {
      midPromptFiredRef.current = true;
      const line = getFocusCoachLine(settings.coachMode, 'mid', selectedTask?.title);
      mmSpeak(settings.ttsEnabled, line, settings.coachMode);
    }
  }, [isRunning, secondsLeft, plannedSeconds, settings.coachMode, settings.ttsEnabled, selectedTask?.title]);

  async function start() {
    const now = Date.now();
    setIsRunning(true);
    setStartedAt(now);
    setAccumulatedMs(0);
    lastRunStartRef.current = now;
    midPromptFiredRef.current = false;

    setSecondsLeft(plannedSeconds);

    void mmHapticImpact(settings.hapticsEnabled, 'medium');
    const line = getFocusCoachLine(settings.coachMode, 'start', selectedTask?.title);
    mmSpeak(settings.ttsEnabled, line, settings.coachMode);

    const n = getFocusEndNotification(settings.coachMode, selectedTask?.title);
    notificationIdRef.current = await scheduleFocusEndNotification(plannedSeconds, n.title, n.body);
  }

  async function pause() {
    if (!isRunning) return;
    setIsRunning(false);
    const now = Date.now();
    const runMs = lastRunStartRef.current ? now - lastRunStartRef.current : 0;
    setAccumulatedMs((ms) => ms + Math.max(0, runMs));
    lastRunStartRef.current = null;

    void mmHapticImpact(settings.hapticsEnabled, 'light');
    const line = getFocusCoachLine(settings.coachMode, 'pause', selectedTask?.title);
    mmSpeak(settings.ttsEnabled, line, settings.coachMode);

    await cancelNotification(notificationIdRef.current);
    notificationIdRef.current = null;
  }

  async function resume() {
    if (isRunning) return;
    if (startedAt === null) return;
    setIsRunning(true);
    lastRunStartRef.current = Date.now();

    void mmHapticImpact(settings.hapticsEnabled, 'medium');
    const line = getFocusCoachLine(settings.coachMode, 'resume', selectedTask?.title);
    mmSpeak(settings.ttsEnabled, line, settings.coachMode);

    const n = getFocusEndNotification(settings.coachMode, selectedTask?.title);
    notificationIdRef.current = await scheduleFocusEndNotification(secondsLeft, n.title, n.body);
  }

  async function stop(outcome: 'stopped' | 'interrupted' = 'stopped') {
    const now = Date.now();
    setIsRunning(false);
    mmStopSpeaking();
    await cancelNotification(notificationIdRef.current);
    notificationIdRef.current = null;

    const runMs = lastRunStartRef.current ? now - lastRunStartRef.current : 0;
    const actualMs = accumulatedMs + Math.max(0, runMs);
    const started = startedAt ?? now - actualMs;

    if (startedAt !== null && actualMs > 5 * 1000) {
      logFocusSession({
        startedAt: started,
        endedAt: now,
        plannedMs: plannedSeconds * 1000,
        actualMs,
        taskId: selectedTaskId,
        outcome,
      });
    }

    setAccumulatedMs(0);
    setStartedAt(null);
    lastRunStartRef.current = null;
    midPromptFiredRef.current = false;
    setSecondsLeft(plannedSeconds);

    void mmHapticImpact(settings.hapticsEnabled, 'light');
  }

  const spentSeconds = Math.floor((accumulatedMs + (isRunning && lastRunStartRef.current ? Date.now() - lastRunStartRef.current : 0)) / 1000);
  const coachLine = useMemo(() => {
    if (isRunning) return getFocusCoachLine(settings.coachMode, 'mid', selectedTask?.title);
    if (startedAt) return getFocusCoachLine(settings.coachMode, 'resume', selectedTask?.title);
    return getFocusCoachLine(settings.coachMode, 'start', selectedTask?.title);
  }, [isRunning, startedAt, settings.coachMode, selectedTask?.title]);

  return (
    <MMScreen>
      <View style={{ gap: appTheme.space.sm }}>
        <MMText variant="title" weight="900">
          Focus
        </MMText>
        <MMText variant="muted">Short sprints. Clean cues. No guilt.</MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Focus timer
          </MMText>
          <MMText variant="muted">{coachLine}</MMText>

          <View
            style={{
              padding: appTheme.space.lg,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor: appTheme.colors.surfaceAlt,
              alignItems: 'center',
              gap: 6,
            }}
          >
            <MMText variant="mono" weight="900" style={{ fontSize: 48, letterSpacing: 1.2 }}>
              {formatMmSs(secondsLeft)}
            </MMText>
            <MMText variant="muted">
              Planned {formatMmSs(plannedSeconds)} • Spent {formatMmSs(spentSeconds)}
            </MMText>
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {isRunning ? (
              <>
                <MMButton label="Pause" variant="secondary" onPress={pause} />
                <MMButton label="Stop" variant="danger" onPress={() => stop('stopped')} />
              </>
            ) : startedAt ? (
              <>
                <MMButton label="Resume" onPress={resume} />
                <MMButton label="Stop" variant="danger" onPress={() => stop('interrupted')} />
              </>
            ) : (
              <>
                <MMButton label="Start" onPress={start} />
                <MMButton label="15 min" variant="secondary" onPress={() => setPlannedMinutes(15)} />
                <MMButton label="25 min" variant="secondary" onPress={() => setPlannedMinutes(25)} />
                <MMButton label="45 min" variant="ghost" onPress={() => setPlannedMinutes(45)} />
              </>
            )}
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Link a task (optional)
          </MMText>
          <MMText variant="muted">
            Attach this focus block to a task so your dashboard can show what you actually moved forward.
          </MMText>

          {openTasks.length === 0 ? (
            <MMText variant="muted">No open tasks yet. Add one in Tasks if you want.</MMText>
          ) : (
            <View style={{ gap: appTheme.space.sm }}>
              <Pressable
                onPress={() => setSelectedTaskId(undefined)}
                style={{
                  padding: appTheme.space.md,
                  borderRadius: appTheme.radius.lg,
                  backgroundColor: selectedTaskId ? appTheme.colors.surfaceAlt : appTheme.colors.accent2,
                  borderWidth: 1,
                  borderColor: appTheme.colors.border,
                }}
              >
                <MMText weight="900" style={{ color: selectedTaskId ? appTheme.colors.text : '#07101F' }}>
                  No task (general focus)
                </MMText>
              </Pressable>

              {openTasks.slice(0, 6).map((t) => (
                <Pressable
                  key={t.id}
                  onPress={() => setSelectedTaskId(t.id)}
                  style={{
                    padding: appTheme.space.md,
                    borderRadius: appTheme.radius.lg,
                    backgroundColor: selectedTaskId === t.id ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
                    borderWidth: 1,
                    borderColor: appTheme.colors.border,
                  }}
                >
                  <MMText weight="900" style={{ color: selectedTaskId === t.id ? '#07101F' : appTheme.colors.text }}>
                    {t.title}
                  </MMText>
                  <MMText
                    variant="muted"
                    style={{ color: selectedTaskId === t.id ? 'rgba(7,16,31,0.75)' : appTheme.colors.textMuted }}
                  >
                    Tap to {selectedTaskId === t.id ? 'selected' : 'select'}
                  </MMText>
                </Pressable>
              ))}
              {openTasks.length > 6 ? <MMText variant="muted">+ {openTasks.length - 6} more tasks</MMText> : null}
            </View>
          )}
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Custom duration
          </MMText>
          <MMText variant="muted">Choose 1–120 minutes. Keep it small enough to win.</MMText>
          <MMInput
            label="Minutes"
            value={String(plannedMinutes)}
            onChangeText={(txt) => {
              const n = Number(txt.replace(/[^\d]/g, ''));
              if (!Number.isFinite(n)) return;
              setPlannedMinutes(clamp(n, 1, 120));
            }}
            keyboardType="number-pad"
            editable={!isRunning && !startedAt}
            hint={isRunning || startedAt ? 'Stop the current session to change duration.' : undefined}
          />
        </View>
      </MMCard>
    </MMScreen>
  );
}

