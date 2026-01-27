import React from 'react';
import { View } from 'react-native';

import { JebEnterpriseMark } from '../branding/JebEnterpriseMark';
import { JebCopyright } from '../branding/JebCopyright';
import { appTheme } from '../theme/appTheme';
import { MMButton } from './MMButton';
import { MMCard } from './MMCard';
import { MMText } from './MMText';

export class MMErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // In a production app, we’d also record a non-sensitive crash signal.
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <View style={{ flex: 1, backgroundColor: appTheme.colors.bg, padding: appTheme.space.xl, justifyContent: 'center' }}>
        <MMCard>
          <View style={{ gap: appTheme.space.lg, alignItems: 'center' }}>
            <JebEnterpriseMark size="md" />
            <MMText weight="900" style={{ fontSize: 20, textAlign: 'center' }}>
              MindMarshal hit an unexpected error
            </MMText>
            <MMText variant="muted" style={{ textAlign: 'center' }}>
              Please close and reopen the app. Your data is stored on-device.
            </MMText>
            <MMButton label="Try again" variant="secondary" onPress={() => this.setState({ hasError: false })} />
            <JebCopyright />
          </View>
        </MMCard>
      </View>
    );
  }
}

