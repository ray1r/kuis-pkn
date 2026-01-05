import { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  View
} from 'react-native';

export default function QuizScreen({ navigation }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadQuestions = async () => {
      try {
        const res = await fetch(
          'https://virtual-lab-kebangsaan.vercel.app/api/questions'
        );

        if (!res.ok) {
          throw new Error('API tidak merespons');
        }

        const data = await res.json();

        if (mounted && data?.questions?.length) {
          setQuestions(data.questions);
        } else {
          throw new Error('Soal kosong');
        }
      } catch (err) {
        if (mounted) {
          setError(err.message);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadQuestions();

    return () => {
      mounted = false;
    };
  }, []);

  // ================= RENDER STATE =================

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Error: {error}</Text>
      </View>
    );
  }

  if (!questions.length) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Tidak ada soal</Text>
      </View>
    );
  }

  const q = questions[index];

  return (
    <SafeAreaView>
      <ScrollView style={{ padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          {q.question}
        </Text>

        {q.choices.map((c, i) => (
          <TouchableOpacity
            key={i}
            style={{
              backgroundColor: '#1976D2',
              padding: 15,
              marginVertical: 8,
              borderRadius: 10
            }}
            onPress={() => {
              if (index + 1 < questions.length) {
                setIndex(index + 1);
              } else {
                navigation.replace('Result', { score: 0 });
              }
            }}
          >
            <Text style={{ color: 'white', textAlign: 'center' }}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
