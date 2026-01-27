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

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const;

function pickLetter() {
  return LETTERS[Math.floor(Math.random() * LETTERS.length)];
}

export function NBackScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const logGameRun = useAppStore((s) => s.logGameRun);

  const [n, setN] = useState(2);
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [current, setCurrent] = useState<string>('—');
  const [sequence, setSequence] = useState<string[]>([]);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [missed, setMissed] = useState(0);

  const tickRef = useRef<any>(null);
  const stepRef = useRef<any>(null);
  const expectingRef = useRef(false);
  const respondedRef = useRef(false);

  const canMatch = useMemo(() => sequence.length >= n, [sequence.length, n]);
  const target = useMemo(() => (canMatch ? sequence[sequence.length - n] : null), [canMatch, sequence, n]);
  const isMatch = useMemo(() => (target ? current === target : false), [current, target]);

  function start() {
    setRunning(true);
    setTimeLeft(45);
    setSequence([]);
    setCurrent('—');
    setCorrect(0);
    setWrong(0);
    setMissed(0);
    expectingRef.current = false;
    respondedRef.current = false;
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'start', 'N‑Back'), settings.coachMode);
  }

  const end = useCallback(() => {
    setRunning(false);
    if (tickRef.current) clearInterval(tickRef.current);
    if (stepRef.current) clearInterval(stepRef.current);
    tickRef.current = null;
    stepRef.current = null;
    const score = Math.max(0, correct * 10 - wrong * 6 - missed * 4);
    logGameRun({ game: 'nBack', score, meta: { n, correct, wrong, missed, seconds: 45 } });
    void mmHapticSuccess(settings.hapticsEnabled);
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'end', 'N‑Back'), settings.coachMode);
  }, [correct, logGameRun, missed, n, settings.coachMode, settings.hapticsEnabled, settings.ttsEnabled, wrong]);

  useEffect(() => {
    if (!running) return;
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    if (stepRef.current) clearInterval(stepRef.current);
    stepRef.current = setInterval(() => {
      // If the last stimulus was a match and user didn't respond, count as missed.
      if (expectingRef.current && !respondedRef.current) {
        setMissed((m) => m + 1);
        void mmHapticImpact(settings.hapticsEnabled, 'heavy');
      }
      respondedRef.current = false;

      const next = pickLetter();
      setCurrent(next);
      setSequence((seq) => [...seq, next].slice(-50));
    }, 2500);
    return () => {
      clearInterval(tickRef.current);
      clearInterval(stepRef.current);
    };
  }, [running, settings.hapticsEnabled]);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) end();
  }, [timeLeft, running, end]);

  useEffect(() => {
    // Update expectation each time stimulus changes.
    expectingRef.current = isMatch;
  }, [isMatch]);

  function pressMatch() {
    if (!running) return;
    respondedRef.current = true;
    if (!canMatch) {
      setWrong((w) => w + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
      return;
    }
    if (isMatch) {
      setCorrect((c) => c + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'light');
    } else {
      setWrong((w) => w + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
    }
  }

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MMText variant="title" weight="900">
          N‑Back
        </MMText>
        <MMButton label="Back" variant="ghost" onPress={() => navigation.goBack()} style={{ minHeight: 40 }} />
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="muted">
            {running ? `Tap MATCH when the letter matches ${n} back • ${timeLeft}s` : 'Train working memory. Keep it calm.'}
          </MMText>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <Pressable
              onPress={() => setN(1)}
              disabled={running}
              style={{
                minHeight: 40,
                paddingHorizontal: 14,
                borderRadius: appTheme.radius.lg,
                borderWidth: 1,
                borderColor: appTheme.colors.border,
                backgroundColor: n === 1 ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
                opacity: running ? 0.5 : 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MMText weight="900" style={{ color: n === 1 ? '#07101F' : appTheme.colors.text }}>
                1‑Back
              </MMText>
            </Pressable>
            <Pressable
              onPress={() => setN(2)}
              disabled={running}
              style={{
                minHeight: 40,
                paddingHorizontal: 14,
                borderRadius: appTheme.radius.lg,
                borderWidth: 1,
                borderColor: appTheme.colors.border,
                backgroundColor: n === 2 ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
                opacity: running ? 0.5 : 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MMText weight="900" style={{ color: n === 2 ? '#07101F' : appTheme.colors.text }}>
                2‑Back
              </MMText>
            </Pressable>
            <Pressable
              onPress={() => setN(3)}
              disabled={running}
              style={{
                minHeight: 40,
                paddingHorizontal: 14,
                borderRadius: appTheme.radius.lg,
                borderWidth: 1,
                borderColor: appTheme.colors.border,
                backgroundColor: n === 3 ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
                opacity: running ? 0.5 : 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MMText weight="900" style={{ color: n === 3 ? '#07101F' : appTheme.colors.text }}>
                3‑Back
              </MMText>
            </Pressable>
          </View>

          <View
            style={{
              height: 180,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor: appTheme.colors.surfaceAlt,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MMText weight="900" style={{ fontSize: 64 }}>
              {current}
            </MMText>
            <MMText variant="muted">
              Correct: <MMText weight="900">{correct}</MMText> • Wrong: <MMText weight="900">{wrong}</MMText> • Missed:{' '}
              <MMText weight="900">{missed}</MMText>
            </MMText>
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {running ? (
              <>
                <MMButton label="MATCH" onPress={pressMatch} />
                <MMButton label="End" variant="danger" onPress={end} />
              </>
            ) : (
              <MMButton label="Start 45s" onPress={start} />
            )}
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

