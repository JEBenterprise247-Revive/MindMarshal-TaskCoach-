import React from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { appTheme } from '../../theme/appTheme';

export function CoachScreen() {
  return (
    <MMScreen>
      <View style={{ gap: appTheme.space.sm }}>
        <MMText variant="title" weight="900">
          Coach
        </MMText>
        <MMText variant="muted">Adaptive support in your style.</MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Modes
          </MMText>
          <MMText variant="muted">
            We’ll ship 3 personalities: Drill Sergeant, Warm Ally, and Calm Analyst — all on-device.
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Drill Sergeant" onPress={() => {}} />
            <MMButton label="Warm Ally" variant="secondary" onPress={() => {}} />
            <MMButton label="Calm Analyst" variant="ghost" onPress={() => {}} />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

