import { View, Text } from 'react-native';

export default function ResultScreen({ route }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Skor Akhir</Text>
      <Text>{route.params.score}</Text>
    </View>
  );
}