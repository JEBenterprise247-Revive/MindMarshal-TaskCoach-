import React from 'react';
import { View } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { MMText } from '../components/MMText';

/**
 * Temporary premium wordmark until the official MindMarshal logo file is added.
 * IMPORTANT: Once `assets/brand/mindmarshal-logo.png` exists, we should replace
 * this component to render the official asset (without changing call sites).
 */
export function MindMarshalWordmark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const titleSize = size === 'lg' ? 36 : size === 'md' ? 28 : 20;
  const barWidth = size === 'lg' ? 92 : size === 'md' ? 72 : 52;

  return (
    <View style={{ gap: appTheme.space.xs, alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: appTheme.space.sm }}>
        <View
          style={{
            width: barWidth,
            height: 4,
            borderRadius: 999,
            backgroundColor: appTheme.colors.accent,
          }}
        />
        <View
          style={{
            width: Math.max(26, Math.floor(barWidth * 0.55)),
            height: 4,
            borderRadius: 999,
            backgroundColor: appTheme.colors.accent2,
            opacity: 0.9,
          }}
        />
      </View>
      <MMText weight="900" style={{ fontSize: titleSize, letterSpacing: 0.3 }}>
        MindMarshal
      </MMText>
      <MMText variant="muted" style={{ textAlign: 'center' }}>
        TaskCoach
      </MMText>
    </View>
  );
}

