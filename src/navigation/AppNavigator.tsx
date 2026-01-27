import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { CoachScreen } from '../screens/Coach/CoachScreen';
import { FocusScreen } from '../screens/Focus/FocusScreen';
import { GamesScreen } from '../screens/Games/GamesScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { TasksScreen } from '../screens/Tasks/TasksScreen';
import { appTheme } from '../theme/appTheme';

export type RootStackParamList = {
  MainTabs: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export type MainTabsParamList = {
  Home: undefined;
  Tasks: undefined;
  Focus: undefined;
  Coach: undefined;
  Games: undefined;
};

const Tabs = createBottomTabNavigator<MainTabsParamList>();

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: appTheme.colors.surface,
          borderTopColor: appTheme.colors.border,
        },
        tabBarActiveTintColor: appTheme.colors.accent,
        tabBarInactiveTintColor: appTheme.colors.textMuted,
      }}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: 'Dash' }} />
      <Tabs.Screen name="Tasks" component={TasksScreen} options={{ title: 'Tasks' }} />
      <Tabs.Screen name="Focus" component={FocusScreen} options={{ title: 'Focus' }} />
      <Tabs.Screen name="Coach" component={CoachScreen} options={{ title: 'Coach' }} />
      <Tabs.Screen name="Games" component={GamesScreen} options={{ title: 'Games' }} />
    </Tabs.Navigator>
  );
}

export function AppNavigator() {
  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <RootStack.Screen name="MainTabs" component={MainTabs} />
    </RootStack.Navigator>
  );
}

