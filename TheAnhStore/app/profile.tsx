// app/profile.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.name}>Nguyễn Văn A</Text>
      <TouchableOpacity onPress={() => router.push('../settings')}>
        <Text style={styles.settings}>⚙️ Cài đặt</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 24, fontWeight: 'bold' },
  settings: { color: 'blue', marginTop: 20 },
});
