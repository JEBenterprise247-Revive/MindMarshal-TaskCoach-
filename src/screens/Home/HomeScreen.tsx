import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMInput } from '../../components/MMInput';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { HomeStackParamList, MainTabsParamList } from '../../navigation/types';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';
import { toDateKey } from '../../utils/dates';

export function HomeScreen() {
  type Nav = CompositeNavigationProp<
    NativeStackNavigationProp<HomeStackParamList>,
    BottomTabNavigationProp<MainTabsParamList>
  >;
  const navigation = useNavigation<Nav>();
  const openTasks = useAppStore((s) => s.getOpenTasks());
  const streakDays = useAppStore((s) => s.getStreakDays());
  const focusSessions = useAppStore((s) => s.focusSessions);
  const getTodayCheckin = useAppStore((s) => s.getTodayCheckin);
  const upsertTodayCheckin = useAppStore((s) => s.upsertTodayCheckin);

  const todayCheckin = getTodayCheckin();

  const todayKey = toDateKey(Date.now());
  const todayFocusCount = useMemo(
    () => focusSessions.filter((fs) => toDateKey(fs.startedAt) === todayKey).length,
    [focusSessions, todayKey],
  );

  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(todayCheckin?.mood ?? 3);
  const [energy, setEnergy] = useState<1 | 2 | 3 | 4 | 5>(todayCheckin?.energy ?? 3);
  const [winDraft, setWinDraft] = useState('');
  const [blockerDraft, setBlockerDraft] = useState('');
  const [wins, setWins] = useState<string[]>(todayCheckin?.wins ?? []);
  const [blockers, setBlockers] = useState<string[]>(todayCheckin?.blockers ?? []);

  useEffect(() => {
    if (!todayCheckin) return;
    setMood(todayCheckin.mood);
    setEnergy(todayCheckin.energy);
    setWins(todayCheckin.wins);
    setBlockers(todayCheckin.blockers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayCheckin?.dateKey]);

  function RatingRow({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: 1 | 2 | 3 | 4 | 5;
    onChange: (v: 1 | 2 | 3 | 4 | 5) => void;
  }) {
    return (
      <View style={{ gap: appTheme.space.xs }}>
        <MMText variant="muted" weight="800">
          {label}
        </MMText>
        <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable
              key={n}
              onPress={() => onChange(n as 1 | 2 | 3 | 4 | 5)}
              style={{
                paddingHorizontal: 14,
                minHeight: 40,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: appTheme.radius.lg,
                borderWidth: 1,
                borderColor: appTheme.colors.border,
                backgroundColor: value === n ? appTheme.colors.accent2 : appTheme.colors.surfaceAlt,
              }}
            >
              <MMText weight="900" style={{ color: value === n ? '#07101F' : appTheme.colors.text }}>
                {n}
              </MMText>
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ gap: appTheme.space.xs }}>
          <MMText variant="title" weight="900">
            MindMarshal
          </MMText>
          <MMText variant="muted">Structured momentum. Clear next steps. Support that actually helps.</MMText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open settings"
          onPress={() => navigation.navigate('Settings')}
          style={{
            height: 44,
            width: 44,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: appTheme.colors.surfaceAlt,
            borderWidth: 1,
            borderColor: appTheme.colors.border,
          }}
        >
          <Ionicons name="settings-outline" size={20} color={appTheme.colors.text} />
        </Pressable>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Today’s Command
          </MMText>
          <MMText variant="muted">
            We’ll keep this attention-friendly: one clear priority, short focus blocks, and quick wins.
          </MMText>
          <MMText variant="muted">
            Streak: <MMText weight="900">{streakDays}</MMText> day{streakDays === 1 ? '' : 's'} • Open tasks:{' '}
            <MMText weight="900">{openTasks.length}</MMText> • Focus blocks today:{' '}
            <MMText weight="900">{todayFocusCount}</MMText>
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Open Tasks" onPress={() => navigation.navigate('Tasks')} />
            <MMButton
              label="Start Focus"
              variant="secondary"
              onPress={() => navigation.navigate('Focus')}
            />
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Daily Check‑In
          </MMText>
          <MMText variant="muted">
            Quick and kind. This builds your streak and helps the Coach adapt.
          </MMText>

          <RatingRow label="Mood" value={mood} onChange={setMood} />
          <RatingRow label="Energy" value={energy} onChange={setEnergy} />

          <View style={{ gap: appTheme.space.sm }}>
            <MMInput
              label="Win (add 1–3)"
              value={winDraft}
              onChangeText={setWinDraft}
              placeholder="Example: Started the thing. Sent the email."
            />
            <MMButton
              label="Add Win"
              variant="secondary"
              onPress={() => {
                const v = winDraft.trim();
                if (!v) return;
                setWins((w) => [v, ...w].slice(0, 5));
                setWinDraft('');
              }}
            />
            {wins.length ? (
              <View style={{ gap: appTheme.space.sm }}>
                {wins.map((w, idx) => (
                  <Pressable
                    key={`${w}-${idx}`}
                    onPress={() => setWins((arr) => arr.filter((_, i) => i !== idx))}
                    style={{
                      padding: appTheme.space.md,
                      borderRadius: appTheme.radius.lg,
                      backgroundColor: appTheme.colors.surfaceAlt,
                      borderWidth: 1,
                      borderColor: appTheme.colors.border,
                    }}
                  >
                    <MMText weight="800">✓ {w}</MMText>
                    <MMText variant="muted">Tap to remove</MMText>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </View>

          <View style={{ gap: appTheme.space.sm }}>
            <MMInput
              label="Blocker (optional)"
              value={blockerDraft}
              onChangeText={setBlockerDraft}
              placeholder="Example: Too many tabs. Don’t know where to start."
            />
            <MMButton
              label="Add Blocker"
              variant="ghost"
              onPress={() => {
                const v = blockerDraft.trim();
                if (!v) return;
                setBlockers((b) => [v, ...b].slice(0, 5));
                setBlockerDraft('');
              }}
            />
            {blockers.length ? (
              <View style={{ gap: appTheme.space.sm }}>
                {blockers.map((b, idx) => (
                  <Pressable
                    key={`${b}-${idx}`}
                    onPress={() => setBlockers((arr) => arr.filter((_, i) => i !== idx))}
                    style={{
                      padding: appTheme.space.md,
                      borderRadius: appTheme.radius.lg,
                      backgroundColor: 'rgba(255,176,32,0.10)',
                      borderWidth: 1,
                      borderColor: appTheme.colors.border,
                    }}
                  >
                    <MMText weight="800">• {b}</MMText>
                    <MMText variant="muted">Tap to remove</MMText>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton
              label={todayCheckin ? 'Update Check‑In' : 'Save Check‑In'}
              onPress={() => {
                upsertTodayCheckin({ mood, energy, wins, blockers });
              }}
            />
            {todayCheckin ? <MMText variant="muted">Saved for today.</MMText> : null}
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Quick Actions
          </MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="Coach Check‑In" variant="ghost" onPress={() => navigation.navigate('Coach')} />
            <MMButton label="Brain Games" variant="ghost" onPress={() => navigation.navigate('Games')} />
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

