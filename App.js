import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from './constants/Colors';
import { TeamProvider, useTeam } from './context/TeamContext';

import WelcomeScreen from './screens/WelcomeScreen';
import HeroListScreen from './screens/HeroListScreen';
import HeroDetailScreen from './screens/HeroDetailScreen';
import TeamScreen from './screens/TeamScreen';

const RootStack = createNativeStackNavigator();
const HeroesStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Sekme içi Stack: Kahraman Listesi -> Kahraman Detay
function HeroesStackNavigator() {
  return (
      <HeroesStack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: Colors.card },
            headerTintColor: Colors.gold,
            headerTitleStyle: { fontWeight: 'bold' },
          }}
      >
        <HeroesStack.Screen
            name="HeroList"
            component={HeroListScreen}
            options={{ title: 'Kahramanlar' }}
        />
        <HeroesStack.Screen
            name="HeroDetail"
            component={HeroDetailScreen}
            options={{ title: 'Kahraman Detayı' }}
        />
      </HeroesStack.Navigator>
  );
}

// Alt Sekmeler: Kahramanlar & Takımım
function MainTabs() {
  const { team } = useTeam();

  return (
      <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: Colors.card },
            headerTintColor: Colors.gold,
            headerTitleStyle: { fontWeight: 'bold' },
            tabBarStyle: {
              backgroundColor: Colors.card,
              borderTopColor: Colors.border,
            },
            tabBarActiveTintColor: Colors.gold,
            tabBarInactiveTintColor: Colors.textMuted,
          }}
      >
        <Tab.Screen
            name="HeroesTab"
            component={HeroesStackNavigator}
            options={{
              title: 'Kahramanlar',
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                  <Ionicons name="people" size={size} color={color} />
              ),
            }}
        />
        <Tab.Screen
            name="TeamTab"
            component={TeamScreen}
            options={{
              title: 'Takımım',
              tabBarBadge: team.length > 0 ? team.length : undefined,
              tabBarBadgeStyle: { backgroundColor: Colors.gold, color: Colors.background },
              tabBarIcon: ({ color, size }) => (
                  <Ionicons name="shield" size={size} color={color} />
              ),
            }}
        />
      </Tab.Navigator>
  );
}

export default function App() {
  return (
      <TeamProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <RootStack.Navigator screenOptions={{ headerShown: false }}>
            <RootStack.Screen name="Welcome" component={WelcomeScreen} />
            <RootStack.Screen name="MainTabs" component={MainTabs} />
          </RootStack.Navigator>
        </NavigationContainer>
      </TeamProvider>
  );
}