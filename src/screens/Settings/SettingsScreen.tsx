import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, Switch, View } from 'react-native';

import { JebEnterpriseMark } from '../../branding/JebEnterpriseMark';
import { JebCopyright } from '../../branding/JebCopyright';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { HomeStackParamList } from '../../navigation/types';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';

function Row({
  title,
  description,
  right,
}: {
  title: string;
  description?: string;
  right: React.ReactNode;
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: appTheme.space.md,
      }}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <MMText weight="900">{title}</MMText>
        {description ? <MMText variant="muted">{description}</MMText> : null}
      </View>
      {right}
    </View>
  );
}

export function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const settings = useAppStore((s) => s.settings);
  const setCoachMode = useAppStore((s) => s.setCoachMode);
  const setTtsEnabled = useAppStore((s) => s.setTtsEnabled);
  const setHapticsEnabled = useAppStore((s) => s.setHapticsEnabled);
  const setReduceMotion = useAppStore((s) => s.setReduceMotion);

  return (
    <MMScreen>
      <MMHeader title="Settings" subtitle="Tune your experience." left="back" onLeftPress={() => navigation.goBack()} />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Coach Personality
          </MMText>
          <Row
            title="Level 1 — Support"
            description="Warm, calm, and encouraging."
            right={
              <Switch
                value={settings.coachMode === 'support'}
                onValueChange={() => setCoachMode('support')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'support' ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Level 2 — Command"
            description="Firm, structured, and accountable."
            right={
              <Switch
                value={settings.coachMode === 'command'}
                onValueChange={() => setCoachMode('command')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'command' ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Level 3 — Enforcement"
            description="High-energy execution. Intense, clean, and motivating."
            right={
              <Switch
                value={settings.coachMode === 'enforcement'}
                onValueChange={() => setCoachMode('enforcement')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'enforcement' ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Accessibility & Feel
          </MMText>
          <Row
            title="Voice read‑out"
            description="Coach speaks key prompts."
            right={
              <Switch
                value={settings.ttsEnabled}
                onValueChange={setTtsEnabled}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent }}
                thumbColor={settings.ttsEnabled ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Haptics"
            description="Subtle vibration feedback."
            right={
              <Switch
                value={settings.hapticsEnabled}
                onValueChange={setHapticsEnabled}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent }}
                thumbColor={settings.hapticsEnabled ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Reduce motion"
            description="Less animation, calmer UI."
            right={
              <Switch
                value={settings.reduceMotion}
                onValueChange={setReduceMotion}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.warning }}
                thumbColor={settings.reduceMotion ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Wellness Disclaimer
          </MMText>
          <MMText variant="muted">
            MindMarshal is a wellness, productivity, and coaching tool. It is not a medical or clinical product and
            does not provide diagnosis or treatment. If you need medical advice, please talk with a qualified
            professional.
          </MMText>
          <MMText variant="muted">
            Your data stays on your device by default. We don’t send it to a server.
          </MMText>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Legal
          </MMText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open Privacy Policy"
            onPress={() => navigation.navigate('PrivacyPolicy')}
            style={{
              padding: appTheme.space.md,
              borderRadius: appTheme.radius.lg,
              backgroundColor: appTheme.colors.surfaceAlt,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
            }}
          >
            <MMText weight="900">Privacy Policy</MMText>
            <MMText variant="muted">How MindMarshal handles your data</MMText>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open Terms of Use"
            onPress={() => navigation.navigate('Terms')}
            style={{
              padding: appTheme.space.md,
              borderRadius: appTheme.radius.lg,
              backgroundColor: appTheme.colors.surfaceAlt,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
            }}
          >
            <MMText weight="900">Terms of Use</MMText>
            <MMText variant="muted">Usage and disclaimer</MMText>
          </Pressable>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            About
          </MMText>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open About screen"
            onPress={() => navigation.navigate('About')}
            style={{
              padding: appTheme.space.md,
              borderRadius: appTheme.radius.lg,
              backgroundColor: appTheme.colors.surfaceAlt,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
            }}
          >
            <MMText weight="900">JEB ENTERPRISE</MMText>
            <MMText variant="muted">Company info, branding, and copyright</MMText>
          </Pressable>

          <View
            style={{
              padding: appTheme.space.lg,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor: appTheme.colors.surface,
              alignItems: 'center',
              gap: appTheme.space.md,
            }}
          >
            <JebEnterpriseMark size="md" />
            <JebCopyright />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

