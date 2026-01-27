import React from 'react';
import { View } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { MMText } from '../components/MMText';

/**
 * Text-based JEB ENTERPRISE mark (premium wordmark).
 * This is intentionally vector/text so it renders crisply everywhere.
 * If/when a true image logo is provided, we can swap this component
 * to render an Image without changing any screens.
 */
export function JebEnterpriseMark({
  size = 'md',
  showTagline = true,
}: {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}) {
  const titleSize = size === 'lg' ? 22 : size === 'md' ? 18 : 14;
  const barWidth = size === 'lg' ? 56 : size === 'md' ? 42 : 30;
  const barHeight = size === 'lg' ? 4 : 3;

  return (
    <View style={{ gap: appTheme.space.xs }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: appTheme.space.sm }}>
        <View
          style={{
            width: barWidth,
            height: barHeight,
            borderRadius: 99,
            backgroundColor: appTheme.colors.accent,
          }}
        />
        <View
          style={{
            width: Math.max(18, Math.floor(barWidth * 0.55)),
            height: barHeight,
            borderRadius: 99,
            backgroundColor: appTheme.colors.accent2,
            opacity: 0.9,
          }}
        />
      </View>

      <MMText weight="900" style={{ letterSpacing: 1.4, fontSize: titleSize }}>
        JEB ENTERPRISE
      </MMText>

      {showTagline ? (
        <MMText variant="muted" style={{ letterSpacing: 0.2 }}>
          Built with discipline. Shipped with pride.
        </MMText>
      ) : null}
    </View>
  );
}

