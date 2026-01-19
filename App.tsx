import { View, Text } from 'react-native';
import React from 'react';
import RegistrationScreen from './src/Screen/RegistrationScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LoginPage from './src/component/LoginPage';

const App = () => {
  return (
    <View>
      <LoginPage />
    </View>
  );
};

export default App;
