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

type Rule = 'matchColor' | 'matchWord';

const COLORS = [
  { name: 'RED', hex: '#FF4D6D' },
  { name: 'BLUE', hex: '#4F8CFF' },
  { name: 'GREEN', hex: '#2CE6A5' },
  { name: 'YELLOW', hex: '#FFB020' },
] as const;

function pick<T>(arr: readonly T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function StroopScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const logGameRun = useAppStore((s) => s.logGameRun);

  const [rule, setRule] = useState<Rule>('matchColor');
  const [timeLeft, setTimeLeft] = useState(30);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);

  const [stimWord, setStimWord] = useState<(typeof COLORS)[number]['name']>('RED');
  const [stimColor, setStimColor] = useState<(typeof COLORS)[number]['hex']>('#FF4D6D');

  const intervalRef = useRef<any>(null);

  function nextStimulus() {
    const word = pick(COLORS).name;
    const color = pick(COLORS).hex;
    setStimWord(word);
    setStimColor(color);
    // Occasionally switch rule to force cognitive flexibility.
    if (Math.random() < 0.22) setRule((r) => (r === 'matchColor' ? 'matchWord' : 'matchColor'));
  }

  function start() {
    setRunning(true);
    setTimeLeft(30);
    setScore(0);
    setWrong(0);
    setRule('matchColor');
    nextStimulus();
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'start', 'Stroop Switch'), settings.coachMode);
  }

  const end = useCallback(() => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    const finalScore = Math.max(0, score * 10 - wrong * 5);
    logGameRun({
      game: 'stroop',
      score: finalScore,
      meta: { correct: score, wrong, seconds: 30 },
    });
    void mmHapticSuccess(settings.hapticsEnabled);
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'end', 'Stroop Switch'), settings.coachMode);
  }, [logGameRun, score, settings.coachMode, settings.hapticsEnabled, settings.ttsEnabled, wrong]);

  useEffect(() => {
    if (!running) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) end();
  }, [timeLeft, running, end]);

  const prompt = useMemo(() => {
    return rule === 'matchColor' ? 'Tap the COLOR' : 'Tap the WORD';
  }, [rule]);

  function handleChoice(choice: (typeof COLORS)[number]['name']) {
    if (!running) return;
    const correct = rule === 'matchWord' ? choice === stimWord : choice === COLORS.find((c) => c.hex === stimColor)?.name;
    if (correct) {
      setScore((s) => s + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'light');
    } else {
      setWrong((w) => w + 1);
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
    }
    nextStimulus();
  }

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MMText variant="title" weight="900">
          Stroop Switch
        </MMText>
        <MMButton label="Back" variant="ghost" onPress={() => navigation.goBack()} style={{ minHeight: 40 }} />
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="muted">
            {running ? `${prompt} • ${timeLeft}s` : 'Start, then respond fast. Rule changes sometimes.'}
          </MMText>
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
            <MMText weight="900" style={{ fontSize: 42, color: stimColor }}>
              {stimWord}
            </MMText>
            <MMText variant="muted">
              Correct: <MMText weight="900">{score}</MMText> • Wrong: <MMText weight="900">{wrong}</MMText>
            </MMText>
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {COLORS.map((c) => (
              <Pressable
                key={c.name}
                onPress={() => handleChoice(c.name)}
                style={{
                  minHeight: 46,
                  paddingHorizontal: appTheme.space.lg,
                  borderRadius: appTheme.radius.lg,
                  borderWidth: 1,
                  borderColor: appTheme.colors.border,
                  backgroundColor: appTheme.colors.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MMText weight="900">{c.name}</MMText>
              </Pressable>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {!running ? (
              <MMButton label="Start 30s" onPress={start} />
            ) : (
              <MMButton label="End" variant="danger" onPress={end} />
            )}
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

