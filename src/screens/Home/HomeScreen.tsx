import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { appTheme } from '../../theme/appTheme';

export function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <MMScreen>
      <View style={{ gap: appTheme.space.sm }}>
        <MMText variant="title" weight="900">
          MindMarshal
        </MMText>
        <MMText variant="muted">
          Structured momentum. Clear next steps. Support that actually helps.
        </MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Today’s Command
          </MMText>
          <MMText variant="muted">
            We’ll keep this ADHD-friendly: one clear priority, short focus blocks, and quick wins.
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Open Tasks" onPress={() => navigation.navigate('Tasks')} />
            <MMButton
              label="Start Focus"
              variant="secondary"
              onPress={() => navigation.navigate('Focus')}
            />
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Quick Actions
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Coach Check‑In" variant="ghost" onPress={() => navigation.navigate('Coach')} />
            <MMButton label="Brain Games" variant="ghost" onPress={() => navigation.navigate('Games')} />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

