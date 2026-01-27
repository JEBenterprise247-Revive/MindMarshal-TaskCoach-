import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, View } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { MMText } from './MMText';

export type MMHeaderProps = {
  title: string;
  subtitle?: string;
  left?: 'back' | React.ReactNode;
  onLeftPress?: () => void;
  right?: React.ReactNode;
};

export function MMHeader({ title, subtitle, left, onLeftPress, right }: MMHeaderProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: appTheme.space.md }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: appTheme.space.sm, flex: 1 }}>
        {left ? (
          left === 'back' ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back"
              onPress={onLeftPress}
              style={{
                height: 44,
                width: 44,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: appTheme.colors.surfaceAlt,
                borderWidth: 1,
                borderColor: appTheme.colors.border,
              }}
            >
              <Ionicons name="chevron-back" size={20} color={appTheme.colors.text} />
            </Pressable>
          ) : (
            left
          )
        ) : null}

        <View style={{ gap: subtitle ? 2 : 0, flex: 1 }}>
          <MMText variant="title" weight="900">
            {title}
          </MMText>
          {subtitle ? <MMText variant="muted">{subtitle}</MMText> : null}
        </View>
      </View>

      {right ? <View>{right}</View> : null}
    </View>
  );
}

