import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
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

function randInt(maxExclusive: number) {
  return Math.floor(Math.random() * maxExclusive);
}

function uniqueCells(count: number, total: number) {
  const set = new Set<number>();
  while (set.size < count) set.add(randInt(total));
  return [...set];
}

export function MemoryGridScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const logGameRun = useAppStore((s) => s.logGameRun);

  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState<'idle' | 'show' | 'recall' | 'done'>('idle');
  const [targets, setTargets] = useState<number[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const gridSize = 4; // 4x4
  const total = gridSize * gridSize;

  const targetCount = useMemo(() => Math.min(2 + level, 8), [level]);

  function startRound() {
    const t = uniqueCells(Math.min(targetCount, total), total);
    setTargets(t);
    setSelected([]);
    setPhase('show');
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    setTimeout(() => setPhase('recall'), 900);
  }

  function start() {
    setLevel(1);
    startRound();
    mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'start', 'Memory Grid'), settings.coachMode);
  }

  function toggleCell(idx: number) {
    if (phase !== 'recall') return;
    setSelected((s) => (s.includes(idx) ? s.filter((x) => x !== idx) : [...s, idx]));
  }

  function submit() {
    if (phase !== 'recall') return;
    const correct = targets.every((t) => selected.includes(t)) && selected.every((s) => targets.includes(s));
    if (correct) {
      void mmHapticSuccess(settings.hapticsEnabled);
      const next = level + 1;
      setLevel(next);
      startRound();
      mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'success', 'Memory Grid'), settings.coachMode);
    } else {
      void mmHapticImpact(settings.hapticsEnabled, 'heavy');
      setPhase('done');
      logGameRun({ game: 'memoryGrid', score: level, meta: { reachedLevel: level } });
      mmSpeak(settings.ttsEnabled, getGameCoachLine(settings.coachMode, 'end', 'Memory Grid'), settings.coachMode);
    }
  }

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MMText variant="title" weight="900">
          Memory Grid
        </MMText>
        <MMButton label="Back" variant="ghost" onPress={() => navigation.goBack()} style={{ minHeight: 40 }} />
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="muted">
            {phase === 'idle'
              ? 'Memorize highlighted tiles, then tap them back.'
              : phase === 'show'
                ? 'Look…'
                : phase === 'recall'
                  ? 'Recall.'
                  : `Run complete. Level reached: ${level}`}
          </MMText>
          <MMText variant="muted">
            Level: <MMText weight="900">{level}</MMText>
          </MMText>

          <View style={{ gap: appTheme.space.sm }}>
            {Array.from({ length: gridSize }).map((_, r) => (
              <View key={r} style={{ flexDirection: 'row', gap: appTheme.space.sm }}>
                {Array.from({ length: gridSize }).map((__, c) => {
                  const idx = r * gridSize + c;
                  const showTarget = phase === 'show' && targets.includes(idx);
                  const isSelected = phase === 'recall' && selected.includes(idx);
                  return (
                    <Pressable
                      key={idx}
                      onPress={() => toggleCell(idx)}
                      style={{
                        flex: 1,
                        aspectRatio: 1,
                        borderRadius: appTheme.radius.lg,
                        borderWidth: 1,
                        borderColor: appTheme.colors.border,
                        backgroundColor: showTarget || isSelected ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
                        opacity: phase === 'show' || phase === 'recall' ? 1 : 0.7,
                      }}
                    />
                  );
                })}
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            {phase === 'idle' || phase === 'done' ? (
              <MMButton label="Start" onPress={start} />
            ) : (
              <>
                <MMButton label="Submit" onPress={submit} />
                <MMButton label="Reset" variant="secondary" onPress={() => setPhase('idle')} />
              </>
            )}
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

