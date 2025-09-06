import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import VideoList from './screens/VideoList';
import VideoPlayer from './screens/VideoPlayer';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="List" component={VideoList} />
        <Stack.Screen name="Player" component={VideoPlayer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
