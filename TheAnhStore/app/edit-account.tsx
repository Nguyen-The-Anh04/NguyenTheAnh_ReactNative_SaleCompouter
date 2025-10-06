import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { API_ORDER_URL } from '../utils/config'; // ✅ Đảm bảo đúng đường dẫn

interface User {
  id: number;
  username: string;
  email: string;
  name?: string;
}

export default function EditAccountScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setUsername(parsedUser.username || '');
          setEmail(parsedUser.email || '');
          setName(parsedUser.name || '');
        }
      } catch (err) {
        Alert.alert('❌ Lỗi', 'Không thể tải thông tin người dùng');
      }
    };

    loadUser();
  }, []);

  const handleSave = async () => {
    if (!user) return;

    if (password && password !== confirmPassword) {
      Alert.alert('❌ Lỗi', 'Mật khẩu xác nhận không khớp');
      return;
    }

    try {
      const bodyData: any = {
        TenTaiKhoan: username,
        Email: email,
        name: name,
      };

      if (password) {
        bodyData.MatKhau = password; // 🔁 Tên field phải đúng với backend
      }

      const response = await fetch(`${API_ORDER_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Cập nhật thất bại');
      }

      const updatedUser = {
        ...user,
        username,
        email,
        name,
      };

      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      Alert.alert('✅ Thành công', 'Cập nhật thông tin thành công');
      router.replace('/account'); // 🔙 Quay về trang tài khoản
    } catch (err: unknown) {
      const message = (err as Error).message || 'Có lỗi xảy ra';
      Alert.alert('❌ Lỗi', message);
    }
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>Đang tải thông tin người dùng...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* 🔙 Icon quay lại */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/account')}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Chỉnh sửa tài khoản</Text>
      </View>

      {/* Tên đăng nhập */}
      <Text style={styles.label}>Tên đăng nhập</Text>
      <TextInput
        value={username}
        onChangeText={setUsername}
        style={styles.input}
        placeholder="Nhập tên đăng nhập"
      />

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        placeholder="Nhập email"
      />

      {/* Họ tên */}
      <Text style={styles.label}>Họ tên</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholder="Nhập họ tên"
      />

      {/* Mật khẩu mới */}
      <Text style={styles.label}>Mật khẩu mới</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        placeholder="Nhập mật khẩu mới"
        secureTextEntry
      />

      {/* Xác nhận mật khẩu */}
      <Text style={styles.label}>Xác nhận mật khẩu</Text>
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.input}
        placeholder="Nhập lại mật khẩu"
        secureTextEntry
      />

      {/* Nút lưu */}
      <Button title="💾 Lưu thay đổi" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
});
