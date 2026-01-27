import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useMemo, useState } from 'react';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMInput } from '../../components/MMInput';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { TasksStackParamList } from '../../navigation/types';
import { getTaskNudgeLine } from '../../services/coachEngine';
import { useAppStore } from '../../store/appStore';
import type { TaskPriority } from '../../types/models';
import { appTheme } from '../../theme/appTheme';

export function TasksScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>();
  const tasks = useAppStore((s) => s.tasks);
  const addTask = useAppStore((s) => s.addTask);
  const toggleTaskComplete = useAppStore((s) => s.toggleTaskComplete);
  const coachMode = useAppStore((s) => s.settings.coachMode);

  const openTasks = useMemo(() => tasks.filter((t) => !t.completedAt), [tasks]);
  const doneTasks = useMemo(() => tasks.filter((t) => !!t.completedAt), [tasks]);

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  return (
    <MMScreen>
      <MMHeader title="Tasks" subtitle="Clear. Small. Finishable." />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <MMText variant="subtitle" weight="900">
              Open ({openTasks.length})
            </MMText>
            <MMButton label="Add" onPress={() => setModalOpen(true)} style={{ minHeight: 40 }} />
          </View>

          {openTasks.length === 0 ? (
            <MMText variant="muted">
              {getTaskNudgeLine(coachMode, 'empty')}
            </MMText>
          ) : (
            <View style={{ gap: appTheme.space.sm }}>
              <MMText variant="muted">{getTaskNudgeLine(coachMode, 'openList')}</MMText>
              {openTasks.map((t) => {
                const doneSteps = t.steps.filter((s) => !!s.doneAt).length;
                const totalSteps = t.steps.length;
                return (
                  <Pressable
                    key={t.id}
                    onPress={() => navigation.navigate('TaskDetail', { taskId: t.id })}
                    style={{
                      padding: appTheme.space.md,
                      borderRadius: appTheme.radius.lg,
                      backgroundColor: appTheme.colors.surfaceAlt,
                      borderWidth: 1,
                      borderColor: appTheme.colors.border,
                    }}
                  >
                    <View style={{ gap: 6 }}>
                      <MMText weight="900">{t.title}</MMText>
                      <MMText variant="muted">
                        {totalSteps ? `${doneSteps}/${totalSteps} steps` : 'Tap to break into steps'}
                      </MMText>
                      <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
                        <MMButton
                          label="Done"
                          variant="secondary"
                          onPress={() => toggleTaskComplete(t.id)}
                          style={{ minHeight: 38, paddingHorizontal: 14 }}
                        />
                        <MMButton
                          label="Breakdown"
                          variant="ghost"
                          onPress={() => navigation.navigate('TaskDetail', { taskId: t.id })}
                          style={{ minHeight: 38, paddingHorizontal: 14 }}
                        />
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Completed ({doneTasks.length})
          </MMText>
          {doneTasks.length === 0 ? (
            <MMText variant="muted">Nothing completed yet today. That’s fine — we’ll build momentum.</MMText>
          ) : (
            <View style={{ gap: appTheme.space.sm }}>
              {doneTasks.slice(0, 8).map((t) => (
                <Pressable
                  key={t.id}
                  onPress={() => navigation.navigate('TaskDetail', { taskId: t.id })}
                  style={{
                    padding: appTheme.space.md,
                    borderRadius: appTheme.radius.lg,
                    backgroundColor: 'rgba(18,35,61,0.60)',
                    borderWidth: 1,
                    borderColor: appTheme.colors.border,
                  }}
                >
                  <MMText weight="800" style={{ opacity: 0.7 }}>
                    ✓ {t.title}
                  </MMText>
                </Pressable>
              ))}
              {doneTasks.length > 8 ? <MMText variant="muted">+ {doneTasks.length - 8} more</MMText> : null}
            </View>
          )}
        </View>
      </MMCard>

      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <Pressable
          onPress={() => setModalOpen(false)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.55)',
            padding: appTheme.space.lg,
            justifyContent: 'center',
          }}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: appTheme.colors.surface,
              borderRadius: appTheme.radius.xl,
              padding: appTheme.space.lg,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              gap: appTheme.space.md,
            }}
          >
            <MMText variant="subtitle" weight="900">
              New Task
            </MMText>

            <MMInput label="Title" value={title} onChangeText={setTitle} placeholder="Make it small and concrete" />
            <MMInput
              label="Notes (optional)"
              value={notes}
              onChangeText={setNotes}
              placeholder="Context, links, reminders…"
              multiline
            />

            <View style={{ gap: appTheme.space.sm }}>
              <MMText variant="muted" weight="800">
                Priority
              </MMText>
              <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
                <MMButton
                  label="Low"
                  variant={priority === 'low' ? 'primary' : 'ghost'}
                  onPress={() => setPriority('low')}
                  style={{ minHeight: 40, paddingHorizontal: 14 }}
                />
                <MMButton
                  label="Medium"
                  variant={priority === 'medium' ? 'primary' : 'ghost'}
                  onPress={() => setPriority('medium')}
                  style={{ minHeight: 40, paddingHorizontal: 14 }}
                />
                <MMButton
                  label="High"
                  variant={priority === 'high' ? 'primary' : 'ghost'}
                  onPress={() => setPriority('high')}
                  style={{ minHeight: 40, paddingHorizontal: 14 }}
                />
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: appTheme.space.sm, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <MMButton label="Cancel" variant="ghost" onPress={() => setModalOpen(false)} />
              <MMButton
                label="Create"
                onPress={() => {
                  const trimmed = title.trim();
                  if (!trimmed) return;
                  addTask({ title: trimmed, notes, priority });
                  setTitle('');
                  setNotes('');
                  setPriority('medium');
                  setModalOpen(false);
                }}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </MMScreen>
  );
}

