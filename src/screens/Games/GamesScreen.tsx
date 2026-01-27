import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { GamesStackParamList } from '../../navigation/types';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';

export function GamesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<GamesStackParamList>>();
  const gameRuns = useAppStore((s) => s.gameRuns);

  const stats = useMemo(() => {
    const byGame: Record<string, { best: number; plays: number }> = {};
    for (const r of gameRuns) {
      const key = r.game;
      const prev = byGame[key];
      byGame[key] = {
        best: prev ? Math.max(prev.best, r.score) : r.score,
        plays: prev ? prev.plays + 1 : 1,
      };
    }
    return byGame;
  }, [gameRuns]);

  function metaLine(key: string) {
    const s = stats[key];
    if (!s) return 'New';
    return `Best ${s.best} • ${s.plays} plays`;
  }

  return (
    <MMScreen>
      <View style={{ gap: appTheme.space.sm }}>
        <MMText variant="title" weight="900">
          Brain Games
        </MMText>
        <MMText variant="muted">Train focus, speed, and working memory.</MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Training deck
          </MMText>
          <MMText variant="muted">Short games. Quick feedback. Stats saved on-device.</MMText>
          <View style={{ gap: appTheme.space.sm }}>
            <MMButton
              label={`Reaction Time • ${metaLine('reaction')}`}
              onPress={() => navigation.navigate('ReactionTime')}
            />
            <MMButton
              label={`Stroop Switch • ${metaLine('stroop')}`}
              variant="secondary"
              onPress={() => navigation.navigate('Stroop')}
            />
            <MMButton
              label={`Memory Grid • ${metaLine('memoryGrid')}`}
              variant="secondary"
              onPress={() => navigation.navigate('MemoryGrid')}
            />
            <MMButton
              label={`N‑Back • ${metaLine('nBack')}`}
              variant="ghost"
              onPress={() => navigation.navigate('NBack')}
            />
            <MMButton
              label={`Go / No‑Go • ${metaLine('goNoGo')}`}
              variant="ghost"
              onPress={() => navigation.navigate('GoNoGo')}
            />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

