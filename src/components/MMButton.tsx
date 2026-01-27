import React from 'react';
import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { shadow } from '../theme/shadows';
import { MMText } from './MMText';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

export type MMButtonProps = Omit<PressableProps, 'style'> & {
  label: string;
  variant?: Variant;
  style?: ViewStyle;
};

export function MMButton({ label, variant = 'primary', style, disabled, ...props }: MMButtonProps) {
  const baseBg =
    variant === 'primary'
      ? appTheme.colors.accent
      : variant === 'secondary'
        ? appTheme.colors.surfaceAlt
        : variant === 'danger'
          ? appTheme.colors.danger
          : 'transparent';

  const borderColor = variant === 'ghost' ? appTheme.colors.border : 'transparent';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        shadow(1),
        { backgroundColor: baseBg, borderColor, opacity: disabled ? 0.5 : pressed ? 0.9 : 1 },
        style,
      ]}
      {...props}
    >
      <MMText
        weight="800"
        style={{
          color: variant === 'ghost' ? appTheme.colors.text : '#07101F',
          letterSpacing: 0.2,
        }}
      >
        {label}
      </MMText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 46,
    paddingHorizontal: appTheme.space.lg,
    borderRadius: appTheme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});

