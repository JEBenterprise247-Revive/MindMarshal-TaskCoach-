import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { MMText } from './MMText';

export type MMInputProps = TextInputProps & {
  label?: string;
  hint?: string;
};

export function MMInput({ label, hint, style, ...props }: MMInputProps) {
  return (
    <View style={{ gap: appTheme.space.xs }}>
      {label ? (
        <MMText variant="muted" weight="800" style={{ letterSpacing: 0.2 }}>
          {label}
        </MMText>
      ) : null}
      <TextInput
        placeholderTextColor="rgba(234,240,255,0.35)"
        style={[styles.input, style]}
        {...props}
      />
      {hint ? <MMText variant="muted">{hint}</MMText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: appTheme.colors.surfaceAlt,
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    paddingHorizontal: appTheme.space.md,
    paddingVertical: 12,
    color: appTheme.colors.text,
    fontSize: appTheme.textSize.md,
  },
});

