import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

import { CoachScreen } from '../screens/Coach/CoachScreen';
import { FocusScreen } from '../screens/Focus/FocusScreen';
import { GamesScreen } from '../screens/Games/GamesScreen';
import { GoNoGoScreen } from '../screens/Games/GoNoGoScreen';
import { MemoryGridScreen } from '../screens/Games/MemoryGridScreen';
import { NBackScreen } from '../screens/Games/NBackScreen';
import { ReactionTimeScreen } from '../screens/Games/ReactionTimeScreen';
import { StroopScreen } from '../screens/Games/StroopScreen';
import { AboutScreen } from '../screens/About/AboutScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { PrivacyPolicyScreen } from '../screens/Legal/PrivacyPolicyScreen';
import { TermsScreen } from '../screens/Legal/TermsScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { TaskDetailScreen } from '../screens/Tasks/TaskDetailScreen';
import { TasksScreen } from '../screens/Tasks/TasksScreen';
import type {
  CoachStackParamList,
  FocusStackParamList,
  GamesStackParamList,
  HomeStackParamList,
  MainTabsParamList,
  RootStackParamList,
  TasksStackParamList,
} from './types';
import { appTheme } from '../theme/appTheme';

const RootStack = createNativeStackNavigator<RootStackParamList>();

const Tabs = createBottomTabNavigator<MainTabsParamList>();

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const TasksStack = createNativeStackNavigator<TasksStackParamList>();
const FocusStack = createNativeStackNavigator<FocusStackParamList>();
const CoachStack = createNativeStackNavigator<CoachStackParamList>();
const GamesStack = createNativeStackNavigator<GamesStackParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Settings" component={SettingsScreen} />
      <HomeStack.Screen name="About" component={AboutScreen} />
      <HomeStack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
      <HomeStack.Screen name="Terms" component={TermsScreen} />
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
      <GamesStack.Screen name="ReactionTime" component={ReactionTimeScreen} />
      <GamesStack.Screen name="Stroop" component={StroopScreen} />
      <GamesStack.Screen name="MemoryGrid" component={MemoryGridScreen} />
      <GamesStack.Screen name="NBack" component={NBackScreen} />
      <GamesStack.Screen name="GoNoGo" component={GoNoGoScreen} />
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
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: appTheme.colors.accent,
        tabBarInactiveTintColor: appTheme.colors.textMuted,
        tabBarLabelStyle: { fontWeight: '700' },
        tabBarIcon: ({ focused, color, size }) => {
          // Each screen overrides `tabBarIcon` with the right glyph; fallback here.
          return <Ionicons name={focused ? 'ellipse' : 'ellipse-outline'} size={size} color={color} />;
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          title: 'Dash',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'compass' : 'compass-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Tasks"
        component={TasksStackNavigator}
        options={{
          title: 'Tasks',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'checkmark-circle' : 'checkmark-circle-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Focus"
        component={FocusStackNavigator}
        options={{
          title: 'Focus',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'timer' : 'timer-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Coach"
        component={CoachStackNavigator}
        options={{
          title: 'Coach',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'chatbubble' : 'chatbubble-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Games"
        component={GamesStackNavigator}
        options={{
          title: 'Games',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'game-controller' : 'game-controller-outline'} size={size} color={color} />
          ),
        }}
      />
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

