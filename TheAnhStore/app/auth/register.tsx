import AsyncStorage from '@react-native-async-storage/async-storage';

import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { API_BASE } from '../../utils/api'; // Đổi lại đường dẫn đúng nếu khác

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = async () => {
    // Kiểm tra đầu vào
    if (!name || !email || !password) {
      Alert.alert('❌ Vui lòng điền đầy đủ thông tin');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/taikhoan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          LoaiTaiKhoanID: 2,        // 2 = người dùng
          TenTaiKhoan: email,       // Dùng email làm tên tài khoản
          Matkhau: password,
          Email: email,
          name: name                // Họ tên truyền xuống để lưu vào ChiTietTaiKhoan
        }),
      });

      const data = await response.json();

      if (response.ok) {
  // ✅ Lưu userId vào AsyncStorage để dùng khi tạo đơn hàng
  await AsyncStorage.setItem('userId', data.user.id.toString());

  Alert.alert('🎉 Đăng ký thành công!');
  router.push('/auth/login');
}

       else {
        Alert.alert(data.message || 'Đăng ký thất bại!');
      }
    } catch (err) {
      console.error('❌ Lỗi đăng ký:', err);
      Alert.alert('Không thể kết nối đến máy chủ');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng ký</Text>

      <TextInput
        style={styles.input}
        placeholder="Họ và tên"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Đã có tài khoản?{' '}
        <Text style={{ color: 'blue' }} onPress={() => router.push('/auth/login')}>
          Đăng nhập
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#95aeff',
    padding: 15,
    borderRadius: 6,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  footerText: { marginTop: 20, textAlign: 'center' },
});
