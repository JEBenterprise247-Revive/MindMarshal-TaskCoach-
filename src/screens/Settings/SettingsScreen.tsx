import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Switch, View } from 'react-native';

import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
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
  const navigation = useNavigation();
  const settings = useAppStore((s) => s.settings);
  const setCoachMode = useAppStore((s) => s.setCoachMode);
  const setTtsEnabled = useAppStore((s) => s.setTtsEnabled);
  const setHapticsEnabled = useAppStore((s) => s.setHapticsEnabled);
  const setReduceMotion = useAppStore((s) => s.setReduceMotion);

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MMText variant="title" weight="900">
          Settings
        </MMText>
        <MMText
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          style={{ color: appTheme.colors.textMuted }}
        >
          Back
        </MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Coach Personality
          </MMText>
          <Row
            title="Drill Sergeant"
            description="Direct, firm, and action-oriented."
            right={
              <Switch
                value={settings.coachMode === 'drill'}
                onValueChange={() => setCoachMode('drill')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'drill' ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Warm Ally"
            description="Supportive, kind, and motivating."
            right={
              <Switch
                value={settings.coachMode === 'warm'}
                onValueChange={() => setCoachMode('warm')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'warm' ? '#07101F' : appTheme.colors.textMuted}
              />
            }
          />
          <Row
            title="Calm Analyst"
            description="Structured guidance and small plans."
            right={
              <Switch
                value={settings.coachMode === 'analyst'}
                onValueChange={() => setCoachMode('analyst')}
                trackColor={{ false: appTheme.colors.surfaceAlt, true: appTheme.colors.accent2 }}
                thumbColor={settings.coachMode === 'analyst' ? '#07101F' : appTheme.colors.textMuted}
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
    </MMScreen>
  );
}

