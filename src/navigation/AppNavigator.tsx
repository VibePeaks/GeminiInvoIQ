import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useLocalAuth } from '../context/LocalAuthContext';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ClientListScreen from '../screens/client/ClientListScreen';
import ClientFormScreen from '../screens/client/ClientFormScreen';
import InvoiceListScreen from '../screens/invoice/InvoiceListScreen';
import InvoiceFormScreen from '../screens/invoice/InvoiceFormScreen';
import InvoiceDetailScreen from '../screens/invoice/InvoiceDetailScreen';
import SoWListScreen from '../screens/sow/SoWListScreen';
import SoWDetailScreen from '../screens/sow/SoWDetailScreen';
import UploadSoWScreen from '../screens/sow/UploadSoWScreen';
import ReminderListScreen from '../screens/ReminderListScreen';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  ClientList: undefined;
  ClientForm: { clientId?: string };
  InvoiceList: undefined;
  InvoiceForm: { invoiceId?: string };
  InvoiceDetail: { invoiceId: string };
  SoWList: undefined;
  SoWDetail: { sowId: string };
  UploadSoW: undefined;
  ReminderList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { user } = useLocalAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={user ? "Home" : "Login"}
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'InvoIQ' }}
        />
        <Stack.Screen
          name="ClientList"
          component={ClientListScreen}
          options={{ title: 'Clients' }}
        />
        <Stack.Screen
          name="ClientForm"
          component={ClientFormScreen}
          options={({ route }) => ({
            title: route.params?.clientId ? 'Edit Client' : 'Add Client',
          })}
        />
        <Stack.Screen
          name="InvoiceList"
          component={InvoiceListScreen}
          options={{ title: 'Invoices' }}
        />
        <Stack.Screen
          name="InvoiceForm"
          component={InvoiceFormScreen}
          options={({ route }) => ({
            title: route.params?.invoiceId ? 'Edit Invoice' : 'Create Invoice',
          })}
        />
        <Stack.Screen
          name="InvoiceDetail"
          component={InvoiceDetailScreen}
          options={{ title: 'Invoice Details' }}
        />
        <Stack.Screen
          name="SoWList"
          component={SoWListScreen}
          options={{ title: 'Statements of Work' }}
        />
        <Stack.Screen
          name="SoWDetail"
          component={SoWDetailScreen}
          options={{ title: 'SoW Details' }}
        />
        <Stack.Screen
          name="UploadSoW"
          component={UploadSoWScreen}
          options={{ title: 'Upload SoW' }}
        />
        <Stack.Screen
          name="ReminderList"
          component={ReminderListScreen}
          options={{ title: 'Reminders' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
