import React from 'react';
import { View } from 'react-native';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { appTheme } from '../../theme/appTheme';

export function TasksScreen() {
  return (
    <MMScreen>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <MMText variant="title" weight="900">
          Tasks
        </MMText>
        <MMText variant="muted">Clear. Small. Finishable.</MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Coming online
          </MMText>
          <MMText variant="muted">
            Next we’ll add task creation, breakdown steps, edits, completion, and persistence.
          </MMText>
          <MMButton label="Add Task" onPress={() => {}} />
        </View>
      </MMCard>
    </MMScreen>
  );
}

