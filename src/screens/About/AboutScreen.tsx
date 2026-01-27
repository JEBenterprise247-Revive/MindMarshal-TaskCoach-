import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';
import React from 'react';
import { View } from 'react-native';

import { JebEnterpriseMark } from '../../branding/JebEnterpriseMark';
import { JebCopyright } from '../../branding/JebCopyright';
import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { HomeStackParamList } from '../../navigation/types';
import { appTheme } from '../../theme/appTheme';

export function AboutScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const appVersion =
    Constants.expoConfig?.version ?? Constants.manifest2?.extra?.expoClient?.version ?? '1.0.0';
  const iosBuild = Constants.expoConfig?.ios?.buildNumber;
  const androidCode = Constants.expoConfig?.android?.versionCode;

  return (
    <MMScreen>
      <MMHeader title="About" subtitle="MindMarshal TaskCoach" left="back" onLeftPress={() => navigation.goBack()} />

      <MMCard>
        <View style={{ gap: appTheme.space.lg, alignItems: 'center' }}>
          <JebEnterpriseMark size="lg" />

          <View style={{ gap: appTheme.space.xs, alignItems: 'center' }}>
            <MMText weight="900" style={{ fontSize: 18 }}>
              MindMarshal TaskCoach
            </MMText>
            <MMText variant="muted" style={{ textAlign: 'center' }}>
              Wellness + productivity + coaching. Built for momentum.
            </MMText>
            <MMText variant="muted" style={{ textAlign: 'center' }}>
              Version {appVersion}
              {iosBuild ? ` (iOS build ${iosBuild})` : ''}
              {androidCode ? ` (Android code ${androidCode})` : ''}
            </MMText>
          </View>

          <JebCopyright />

          <MMButton label="Back to Settings" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </MMCard>
    </MMScreen>
  );
}

