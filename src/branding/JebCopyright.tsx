import React from 'react';
import { View } from 'react-native';

import { appTheme } from '../theme/appTheme';
import { MMText } from '../components/MMText';

export function JebCopyright() {
  return (
    <View style={{ gap: appTheme.space.xs }}>
      <MMText variant="muted" style={{ textAlign: 'center' }}>
        Copyright © 2026 JEB ENTERPRISE. All rights reserved.
      </MMText>
    </View>
  );
}

