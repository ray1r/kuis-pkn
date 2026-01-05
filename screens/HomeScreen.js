import { View, Text, Button } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function HomeScreen({ navigation, user }) {
  return (
    <View style={{ padding: 20 }}>
      <Text>Halo, {user.email}</Text>
      <Button title="Mulai Kuis" onPress={() => navigation.navigate('Quiz')} />
      <Button title="Logout" onPress={() => signOut(auth)} />
    </View>
  );
}   