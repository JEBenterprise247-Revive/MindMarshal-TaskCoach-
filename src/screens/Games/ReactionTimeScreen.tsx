import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { GamesStackParamList } from '../../navigation/types';
import { getGameCoachLine } from '../../services/coachEngine';
import { mmHapticImpact, mmHapticSuccess } from '../../services/haptics';
import { mmSpeak } from '../../services/tts';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';

type Phase = 'idle' | 'waiting' | 'ready' | 'result';

export function ReactionTimeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const logGameRun = useAppStore((s) => s.logGameRun);

  const [phase, setPhase] = useState<Phase>('idle');
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const readyAtRef = useRef<number | null>(null);
  const timeoutRef = useRef<any>(null);

  const label = useMemo(() => {
    if (phase === 'idle') return 'Tap START, then tap when it turns green.';
    if (phase === 'waiting') return 'Wait…';
    if (phase === 'ready') return 'TAP!';
    return lastMs !== null ? `Reaction: ${lastMs}ms` : 'Result';
  }, [phase, lastMs]);

  function cleanup() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    readyAtRef.current = null;
  }

  function start() {
    cleanup();
    setLastMs(null);
    setPhase('waiting');
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'start', 'Reaction Time'), settings.coachMode);
    const delay = 700 + Math.floor(Math.random() * 2200);
    timeoutRef.current = setTimeout(() => {
      readyAtRef.current = Date.now();
      setPhase('ready');
      void mmHapticImpact(settings.hapticsEnabled, 'medium');
    }, delay);
  }

  function tap() {
    if (phase === 'waiting') {
      // false start
      cleanup();
      setPhase('result');
      setLastMs(null);
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
      logGameRun({ game: 'reaction', score: 0, meta: { falseStart: true } });
      mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'fail', 'Reaction Time'), settings.coachMode);
      return;
    }
    if (phase !== 'ready') return;
    const now = Date.now();
    const rt = readyAtRef.current ? now - readyAtRef.current : 0;
    cleanup();
    setPhase('result');
    setLastMs(rt);
    setBestMs((b) => (b === null ? rt : Math.min(b, rt)));
    void mmHapticSuccess(settings.hapticsEnabled);
    // Score favors faster reactions; keep simple, capped.
    const score = Math.max(0, 1000 - rt);
    logGameRun({ game: 'reaction', score, meta: { reactionMs: rt } });
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'success', 'Reaction Time'), settings.coachMode);
  }

  return (
    <MMScreen>
      <MMHeader title="Reaction Time" subtitle="Speed + focus under pressure." left="back" onLeftPress={() => navigation.goBack()} />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="muted">{label}</MMText>
          {bestMs !== null ? (
            <MMText variant="muted">
              Best: <MMText weight="900">{bestMs}ms</MMText>
            </MMText>
          ) : null}

          <Pressable
            onPress={tap}
            accessibilityRole="button"
            accessibilityLabel={phase === 'ready' ? 'Tap now' : 'Reaction area'}
            style={{
              height: 240,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor:
                phase === 'ready'
                  ? appTheme.colors.success
                  : phase === 'waiting'
                    ? appTheme.colors.surfaceAlt
                    : appTheme.colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MMText weight="900" style={{ fontSize: 28, color: phase === 'ready' ? '#07101F' : appTheme.colors.text }}>
              {phase === 'ready' ? 'TAP NOW' : phase === 'waiting' ? 'WAIT' : 'READY'}
            </MMText>
          </Pressable>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Start" onPress={start} />
            <MMButton
              label="Reset"
              variant="secondary"
              onPress={() => {
                cleanup();
                setPhase('idle');
                setLastMs(null);
              }}
            />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

