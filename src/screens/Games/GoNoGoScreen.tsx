import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { GamesStackParamList } from '../../navigation/types';
import { getGameCoachLine } from '../../services/coachEngine';
import { mmHapticImpact, mmHapticSuccess } from '../../services/haptics';
import { mmSpeak } from '../../services/tts';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';

type Stim = { kind: 'go' | 'nogo'; label: string };

function nextStim(): Stim {
  // 75% go, 25% nogo
  const nogo = Math.random() < 0.25;
  return nogo ? { kind: 'nogo', label: 'NO‑GO' } : { kind: 'go', label: 'GO' };
}

export function GoNoGoScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const logGameRun = useAppStore((s) => s.logGameRun);

  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [stim, setStim] = useState<Stim>({ kind: 'go', label: 'GO' });
  const [goHits, setGoHits] = useState(0);
  const [goMisses, setGoMisses] = useState(0);
  const [noGoCorrect, setNoGoCorrect] = useState(0);
  const [noGoFalse, setNoGoFalse] = useState(0);

  const tickRef = useRef<any>(null);
  const stepRef = useRef<any>(null);
  const tappedThisStimRef = useRef(false);

  const accuracy = useMemo(() => {
    const total = goHits + goMisses + noGoCorrect + noGoFalse;
    if (!total) return 0;
    const ok = goHits + noGoCorrect;
    return Math.round((ok / total) * 100);
  }, [goHits, goMisses, noGoCorrect, noGoFalse]);

  function start() {
    setRunning(true);
    setTimeLeft(30);
    setGoHits(0);
    setGoMisses(0);
    setNoGoCorrect(0);
    setNoGoFalse(0);
    tappedThisStimRef.current = false;
    setStim(nextStim());
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'start', 'Go / No‑Go'), settings.coachMode);
  }

  const end = useCallback(() => {
    setRunning(false);
    if (tickRef.current) clearInterval(tickRef.current);
    if (stepRef.current) clearInterval(stepRef.current);
    tickRef.current = null;
    stepRef.current = null;
    const score = Math.max(0, goHits * 8 + noGoCorrect * 10 - noGoFalse * 10 - goMisses * 6);
    logGameRun({
      game: 'goNoGo',
      score,
      meta: { accuracy, goHits, goMisses, noGoCorrect, noGoFalse, seconds: 30 },
    });
    void mmHapticSuccess(settings.hapticsEnabled);
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'end', 'Go / No‑Go'), settings.coachMode);
  }, [accuracy, goHits, goMisses, logGameRun, noGoCorrect, noGoFalse, settings.coachMode, settings.hapticsEnabled, settings.ttsEnabled]);

  useEffect(() => {
    if (!running) return;
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    if (stepRef.current) clearInterval(stepRef.current);
    stepRef.current = setInterval(() => {
      // resolve previous stimulus
      if (stim.kind === 'go') {
        if (!tappedThisStimRef.current) setGoMisses((m) => m + 1);
      } else {
        if (!tappedThisStimRef.current) setNoGoCorrect((c) => c + 1);
      }
      tappedThisStimRef.current = false;
      setStim(nextStim());
    }, 900);
    return () => {
      clearInterval(tickRef.current);
      clearInterval(stepRef.current);
    };
  }, [running, stim.kind]);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) end();
  }, [timeLeft, running, end]);

  function tap() {
    if (!running) return;
    if (tappedThisStimRef.current) return;
    tappedThisStimRef.current = true;
    if (stim.kind === 'go') {
      setGoHits((h) => h + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'light');
    } else {
      setNoGoFalse((f) => f + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
    }
  }

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MMText variant="title" weight="900">
          Go / No‑Go
        </MMText>
        <MMButton label="Back" variant="ghost" onPress={() => navigation.goBack()} style={{ minHeight: 40 }} />
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="muted">
            {running ? `Tap for GO, do NOT tap for NO‑GO • ${timeLeft}s` : 'Impulse control training, fast and simple.'}
          </MMText>

          <Pressable
            onPress={tap}
            style={{
              height: 220,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor: stim.kind === 'go' ? appTheme.colors.accent2 : appTheme.colors.danger,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: running ? 1 : 0.6,
            }}
          >
            <MMText weight="900" style={{ fontSize: 44, color: '#07101F' }}>
              {stim.label}
            </MMText>
          </Pressable>

          <MMText variant="muted">
            Accuracy: <MMText weight="900">{accuracy}%</MMText>
          </MMText>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {running ? (
              <MMButton label="End" variant="danger" onPress={end} />
            ) : (
              <MMButton label="Start 30s" onPress={start} />
            )}
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

