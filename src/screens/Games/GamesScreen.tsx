import React from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { appTheme } from '../../theme/appTheme';

export function GamesScreen() {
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
          <MMText variant="muted">
            Next we’ll add 5 mini-games with haptics, clean animations, and stats tracking.
          </MMText>
          <View style={{ gap: appTheme.space.sm }}>
            <MMButton label="Reaction Time" onPress={() => {}} />
            <MMButton label="Stroop Switch" variant="secondary" onPress={() => {}} />
            <MMButton label="Memory Grid" variant="secondary" onPress={() => {}} />
            <MMButton label="N‑Back" variant="ghost" onPress={() => {}} />
            <MMButton label="Go / No‑Go" variant="ghost" onPress={() => {}} />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

