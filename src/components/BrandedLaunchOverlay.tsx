import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, View } from 'react-native';

import { JebEnterpriseMark } from '../branding/JebEnterpriseMark';
import { JebCopyright } from '../branding/JebCopyright';
import { appTheme } from '../theme/appTheme';
import { MMText } from './MMText';

/**
 * In-app branded launch overlay.
 * This is separate from the native splash asset (which should be added for store submission).
 * It guarantees JEB ENTERPRISE branding appears consistently on both platforms at launch.
 */
export function BrandedLaunchOverlay({ reduceMotion, onDone }: { reduceMotion: boolean; onDone?: () => void }) {
  const [visible, setVisible] = useState(true);
  const opacity = useRef(new Animated.Value(1)).current;

  const duration = useMemo(() => (reduceMotion ? 250 : 500), [reduceMotion]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (reduceMotion) {
        setVisible(false);
        onDone?.();
        return;
      }
      Animated.timing(opacity, { toValue: 0, duration, useNativeDriver: true }).start(() => {
        setVisible(false);
        onDone?.();
      });
    }, 900);
    return () => clearTimeout(t);
  }, [duration, onDone, opacity, reduceMotion]);

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: appTheme.colors.bg,
        opacity,
        alignItems: 'center',
        justifyContent: 'center',
        padding: appTheme.space.xl,
      }}
    >
      <View style={{ width: '100%', maxWidth: 520, gap: appTheme.space.xl, alignItems: 'center' }}>
        <JebEnterpriseMark size="lg" />

        <View style={{ gap: 6, alignItems: 'center' }}>
          <MMText weight="900" style={{ fontSize: 26, letterSpacing: 0.2 }}>
            MindMarshal
          </MMText>
          <MMText variant="muted" style={{ textAlign: 'center' }}>
            Structure. Focus blocks. Coaching. Momentum.
          </MMText>
        </View>

        <JebCopyright />
      </View>
    </Animated.View>
  );
}

