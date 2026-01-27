import React from 'react';
import { ScrollView, StyleSheet, View, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { appTheme } from '../theme/appTheme';

export type MMScreenProps = ViewProps & {
  scroll?: boolean;
};

export function MMScreen({ scroll = true, style, children, ...props }: MMScreenProps) {
  const insets = useSafeAreaInsets();
  const content = (
    <View
      style={[
        styles.base,
        { paddingTop: insets.top + appTheme.space.md, paddingBottom: insets.bottom + appTheme.space.lg },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );

  if (!scroll) return content;

  return <ScrollView contentContainerStyle={styles.scrollContent}>{content}</ScrollView>;
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    backgroundColor: appTheme.colors.bg,
    paddingHorizontal: appTheme.space.lg,
    gap: appTheme.space.lg,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: appTheme.colors.bg,
  },
});

