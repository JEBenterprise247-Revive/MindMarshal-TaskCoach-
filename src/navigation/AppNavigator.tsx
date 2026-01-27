import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { CoachScreen } from '../screens/Coach/CoachScreen';
import { FocusScreen } from '../screens/Focus/FocusScreen';
import { GamesScreen } from '../screens/Games/GamesScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { TaskDetailScreen } from '../screens/Tasks/TaskDetailScreen';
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

type HomeStackParamList = {
  Home: undefined;
};

type TasksStackParamList = {
  Tasks: undefined;
  TaskDetail: { taskId: string };
};

type FocusStackParamList = {
  Focus: undefined;
};

type CoachStackParamList = {
  Coach: undefined;
};

type GamesStackParamList = {
  Games: undefined;
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const TasksStack = createNativeStackNavigator<TasksStackParamList>();
const FocusStack = createNativeStackNavigator<FocusStackParamList>();
const CoachStack = createNativeStackNavigator<CoachStackParamList>();
const GamesStack = createNativeStackNavigator<GamesStackParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
    </HomeStack.Navigator>
  );
}

function TasksStackNavigator() {
  return (
    <TasksStack.Navigator screenOptions={{ headerShown: false }}>
      <TasksStack.Screen name="Tasks" component={TasksScreen} />
      <TasksStack.Screen name="TaskDetail" component={TaskDetailScreen} />
    </TasksStack.Navigator>
  );
}

function FocusStackNavigator() {
  return (
    <FocusStack.Navigator screenOptions={{ headerShown: false }}>
      <FocusStack.Screen name="Focus" component={FocusScreen} />
    </FocusStack.Navigator>
  );
}

function CoachStackNavigator() {
  return (
    <CoachStack.Navigator screenOptions={{ headerShown: false }}>
      <CoachStack.Screen name="Coach" component={CoachScreen} />
    </CoachStack.Navigator>
  );
}

function GamesStackNavigator() {
  return (
    <GamesStack.Navigator screenOptions={{ headerShown: false }}>
      <GamesStack.Screen name="Games" component={GamesScreen} />
    </GamesStack.Navigator>
  );
}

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
      <Tabs.Screen name="Home" component={HomeStackNavigator} options={{ title: 'Dash' }} />
      <Tabs.Screen name="Tasks" component={TasksStackNavigator} options={{ title: 'Tasks' }} />
      <Tabs.Screen name="Focus" component={FocusStackNavigator} options={{ title: 'Focus' }} />
      <Tabs.Screen name="Coach" component={CoachStackNavigator} options={{ title: 'Coach' }} />
      <Tabs.Screen name="Games" component={GamesStackNavigator} options={{ title: 'Games' }} />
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

