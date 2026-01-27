import React from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { appTheme } from '../../theme/appTheme';

export function FocusScreen() {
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
          <MMText variant="muted">
            Next we’ll wire a stable timer, session logging, haptics, and coaching prompts.
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Start 15:00" onPress={() => {}} />
            <MMButton label="Start 25:00" variant="secondary" onPress={() => {}} />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

