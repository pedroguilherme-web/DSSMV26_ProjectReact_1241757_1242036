import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityProvider } from './src/store';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return <SafeAreaProvider><ActivityProvider><HomeScreen /></ActivityProvider></SafeAreaProvider>;
}
