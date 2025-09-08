import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { LocalAuthProvider } from './context/LocalAuthContext';
import AppNavigator from './navigation/AppNavigator';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      {/* <LocalAuthProvider> */}
        <AppNavigator />
      {/* </LocalAuthProvider> */}
    </SafeAreaProvider>
  );
};

export default App;
