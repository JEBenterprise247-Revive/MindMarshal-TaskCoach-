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

export function PrivacyPolicyScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <MMScreen>
      <MMHeader title="Privacy Policy" subtitle="Your data stays on your device by default." left="back" onLeftPress={() => navigation.goBack()} />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <JebEnterpriseMark size="sm" showTagline={false} />
          <MMText variant="muted">Last updated: 2026-01-27</MMText>

          <MMText>
            MindMarshal TaskCoach (“MindMarshal”) is a wellness, productivity, and coaching app.
          </MMText>

          <MMText weight="900">What we collect</MMText>
          <MMText variant="muted">
            On-device app data such as tasks, task steps, focus sessions, daily check-ins, game stats, and coach chat history.
          </MMText>

          <MMText weight="900">Where your data lives</MMText>
          <MMText variant="muted">
            Your data is stored on your device using local storage. MindMarshal does not upload your data to a server by default.
          </MMText>

          <MMText weight="900">Microphone & speech recognition (optional)</MMText>
          <MMText variant="muted">
            If you choose to use voice input in the Coach, MindMarshal may request access to your microphone and speech recognition capabilities to turn speech into text.
          </MMText>

          <MMText weight="900">Notifications (optional)</MMText>
          <MMText variant="muted">
            MindMarshal can send local notifications (for example, when a focus block ends).
          </MMText>

          <MMText weight="900">Data sharing</MMText>
          <MMText variant="muted">
            MindMarshal does not sell your data and does not share your data with advertisers.
          </MMText>

          <MMText weight="900">Contact</MMText>
          <MMText variant="muted">
            If you have privacy questions, contact: support@mindmarshal.app (replace with your real support email before publishing).
          </MMText>

          <JebCopyright />
        </View>
      </MMCard>
    </MMScreen>
  );
}

