import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View } from 'react-native';

import { JebEnterpriseMark } from '../../branding/JebEnterpriseMark';
import { JebCopyright } from '../../branding/JebCopyright';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { HomeStackParamList } from '../../navigation/types';
import { appTheme } from '../../theme/appTheme';

export function TermsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <MMScreen>
      <MMHeader title="Terms of Use" subtitle="Wellness + productivity tool (not medical)." left="back" onLeftPress={() => navigation.goBack()} />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <JebEnterpriseMark size="sm" showTagline={false} />
          <MMText variant="muted">Last updated: 2026-01-27</MMText>

          <MMText>
            MindMarshal TaskCoach (“MindMarshal”) is a wellness, productivity, and coaching tool. It is not a medical or clinical product.
          </MMText>

          <MMText weight="900">No medical advice</MMText>
          <MMText variant="muted">
            MindMarshal does not provide diagnosis, treatment, or medical advice. If you need medical advice, please speak with a qualified professional.
          </MMText>

          <MMText weight="900">Your responsibility</MMText>
          <MMText variant="muted">
            You are responsible for how you use the app and any decisions you make based on it.
          </MMText>

          <MMText weight="900">Availability</MMText>
          <MMText variant="muted">
            We may update, change, or discontinue features over time.
          </MMText>

          <MMText weight="900">Contact</MMText>
          <MMText variant="muted">
            Questions: support@mindmarshal.app (replace with your real support email before publishing).
          </MMText>

          <JebCopyright />
        </View>
      </MMCard>
    </MMScreen>
  );
}

