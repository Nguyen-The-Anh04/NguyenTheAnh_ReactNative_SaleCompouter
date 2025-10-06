import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { API_BASE } from '../../utils/api'; // API_BASE = http://192.168.x.x:3000

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('❌ Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE}/api/taikhoan/login?TenTaiKhoan=${encodeURIComponent(username)}&Matkhau=${encodeURIComponent(password)}`
      );

      const data = await res.json();

      if (!res.ok) {
        Alert.alert(data.message || '❌ Sai tên đăng nhập hoặc mật khẩu');
        return;
      }

      // ✅ Lưu user vào bộ nhớ cục bộ
      await AsyncStorage.setItem('user', JSON.stringify(data.user));

      // ✅ Lưu riêng userId để các màn khác dùng (ReviewScreen, Orders...)
      if (data.user?.id) {
        await AsyncStorage.setItem('userId', data.user.id.toString());
        console.log("📌 Đã lưu userId:", data.user.id);
      } else {
        console.warn("⚠️ Không tìm thấy user.id trong response");
      }

      // ✅ Điều hướng dựa vào loại tài khoản
      if (data.user.loaiTaiKhoan === 1) {
        router.replace('/admin/dashboard'); // Admin
      } else {
        router.replace('/'); // Trang chính của user
      }

    } catch (err) {
      console.error('❌ Lỗi kết nối máy chủ:', err);
      Alert.alert('Không thể kết nối đến máy chủ!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <TextInput
        style={styles.input}
        placeholder="Tên tài khoản hoặc email"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Chưa có tài khoản?{' '}
        <Text style={styles.linkText} onPress={() => router.push('/auth/register')}>
          Đăng ký
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#75c8ff',
    padding: 15,
    borderRadius: 6,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  footerText: { marginTop: 20, textAlign: 'center' },
  linkText: { color: 'blue' },
});
