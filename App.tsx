import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import LoginPage from './src/pages/LoginPage';
import UsersPage from './src/pages/UsersPage';
import UserPage from './src/pages/UserPage';
import theme from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="login"
        screenOptions={{
          headerStyle: { backgroundColor: theme.header },
          headerTintColor: theme.text,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="login" component={LoginPage} options={{ title: 'Acesso' }} />
        <Stack.Screen name="users" component={UsersPage} options={{ title: 'Usuários' }} />
        <Stack.Screen name="user" component={UserPage} options={{ title: 'Novo Usuário' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
