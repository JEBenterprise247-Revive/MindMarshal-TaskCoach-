import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMHeader } from '../../components/MMHeader';
import { MMInput } from '../../components/MMInput';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import type { TasksStackParamList } from '../../navigation/types';
import { getTaskNudgeLine } from '../../services/coachEngine';
import { useAppStore } from '../../store/appStore';
import type { UUID } from '../../types/models';
import { appTheme } from '../../theme/appTheme';

type Params = {
  TaskDetail: { taskId: UUID };
};

export function TaskDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>();
  const route = useRoute<RouteProp<Params, 'TaskDetail'>>();
  const { taskId } = route.params;

  const task = useAppStore((s) => s.tasks.find((t) => t.id === taskId));
  const toggleTaskComplete = useAppStore((s) => s.toggleTaskComplete);
  const deleteTask = useAppStore((s) => s.deleteTask);
  const addStep = useAppStore((s) => s.addTaskStep);
  const toggleStep = useAppStore((s) => s.toggleTaskStep);
  const deleteStep = useAppStore((s) => s.deleteTaskStep);
  const coachMode = useAppStore((s) => s.settings.coachMode);

  const [stepTitle, setStepTitle] = useState('');

  const progress = useMemo(() => {
    if (!task) return { done: 0, total: 0 };
    const total = task.steps.length;
    const done = task.steps.filter((s) => !!s.doneAt).length;
    return { done, total };
  }, [task]);

  if (!task) {
    return (
      <MMScreen scroll={false}>
        <MMCard>
          <MMText variant="subtitle" weight="900">
            Task not found
          </MMText>
          <MMButton label="Back" variant="secondary" onPress={() => navigation.goBack()} />
        </MMCard>
      </MMScreen>
    );
  }

  return (
    <MMScreen>
      <MMHeader
        title={task.title}
        subtitle={progress.total ? `${progress.done}/${progress.total} steps complete` : 'Break it down into steps'}
        left="back"
        onLeftPress={() => navigation.goBack()}
      />

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          {task.notes ? <MMText>{task.notes}</MMText> : <MMText variant="muted">No notes yet.</MMText>}

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton
              label={task.completedAt ? 'Mark as Open' : 'Mark as Done'}
              variant={task.completedAt ? 'secondary' : 'primary'}
              onPress={() => toggleTaskComplete(task.id)}
            />
            <MMButton
              label="Delete"
              variant="danger"
              onPress={() => {
                deleteTask(task.id);
                navigation.goBack();
              }}
            />
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Steps
          </MMText>
          <MMText variant="muted">{getTaskNudgeLine(coachMode, 'detail')}</MMText>

          <MMInput
            label="Add a step"
            value={stepTitle}
            onChangeText={setStepTitle}
            placeholder="Example: Open laptop, write 3 bullet points…"
            returnKeyType="done"
            onSubmitEditing={() => {
              const title = stepTitle.trim();
              if (!title) return;
              addStep(task.id, title);
              setStepTitle('');
            }}
          />
          <MMButton
            label="Add Step"
            variant="secondary"
            onPress={() => {
              const title = stepTitle.trim();
              if (!title) return;
              addStep(task.id, title);
              setStepTitle('');
            }}
          />

          <View style={{ gap: appTheme.space.sm }}>
            {task.steps.length === 0 ? (
              <MMText variant="muted">No steps yet. Add your first tiny step above.</MMText>
            ) : (
              task.steps.map((st) => (
                <Pressable
                  key={st.id}
                  onPress={() => toggleStep(task.id, st.id)}
                  style={{
                    padding: appTheme.space.md,
                    borderRadius: appTheme.radius.lg,
                    backgroundColor: appTheme.colors.surfaceAlt,
                    borderWidth: 1,
                    borderColor: appTheme.colors.border,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: appTheme.space.sm }}>
                    <MMText weight="800" style={{ flex: 1, opacity: st.doneAt ? 0.55 : 1 }}>
                      {st.doneAt ? `✓ ${st.title}` : st.title}
                    </MMText>
                    <MMButton
                      label="Remove"
                      variant="ghost"
                      onPress={() => deleteStep(task.id, st.id)}
                      style={{ minHeight: 36, paddingHorizontal: 12 }}
                    />
                  </View>
                </Pressable>
              ))
            )}
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

