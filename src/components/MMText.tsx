import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';

import { appTheme } from '../theme/appTheme';

type Variant = 'body' | 'muted' | 'title' | 'subtitle' | 'mono';

export type MMTextProps = TextProps & {
  variant?: Variant;
  weight?: TextStyle['fontWeight'];
};

export function MMText({ variant = 'body', weight = '600', style, ...props }: MMTextProps) {
  const base: TextStyle = {
    color: appTheme.colors.text,
    fontSize: appTheme.textSize.md,
  };

  const variants: Record<Variant, TextStyle> = {
    body: { color: appTheme.colors.text, fontSize: appTheme.textSize.md },
    muted: { color: appTheme.colors.textMuted, fontSize: appTheme.textSize.md },
    title: { color: appTheme.colors.text, fontSize: appTheme.textSize.xl },
    subtitle: { color: appTheme.colors.text, fontSize: appTheme.textSize.lg },
    mono: { color: appTheme.colors.text, fontFamily: 'Courier', fontSize: appTheme.textSize.md },
  };

  return <Text style={[base, { fontWeight: weight }, variants[variant], style]} {...props} />;
}

