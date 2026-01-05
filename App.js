import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import Login from './screens/LoginScreen';
import Register from './screens/RegisterScreen';
import Home from './screens/HomeScreen';
import Quiz from './screens/QuizScreen';
import Result from './screens/ResultScreen';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, setUser);
  return unsubscribe;
}, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home">
              {props => <Home {...props} user={user} />}
            </Stack.Screen>
            <Stack.Screen name="Quiz" component={Quiz} />
            <Stack.Screen name="Result" component={Result} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}