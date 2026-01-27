import React from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { shadow } from '../theme/shadows';

export type MMCardProps = ViewProps & {
  style?: ViewStyle;
};

export function MMCard({ style, ...props }: MMCardProps) {
  return <View style={[styles.base, shadow(2), style]} {...props} />;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: appTheme.colors.surface,
    borderRadius: appTheme.radius.xl,
    padding: appTheme.space.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
  },
});

