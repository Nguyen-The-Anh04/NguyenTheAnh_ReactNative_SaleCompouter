import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { API_BASE_URL } from '../utils/config';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [userId, setUserId] = useState<number | null>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Lấy ID người dùng từ AsyncStorage
  useEffect(() => {
    const loadUserId = async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUserId(parsed.id);
      }
    };
    loadUserId();
  }, []);

  const handleChangePassword = async () => {
    if (!userId) return;

    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('⚠️ Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('❌ Lỗi', 'Mật khẩu mới không khớp');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/taikhoan/change-password/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const result = await response.json();

      if (!response.ok) {
        Alert.alert('❌ Lỗi', result.message || 'Đổi mật khẩu thất bại');
        return;
      }

      Alert.alert('✅ Thành công', result.message, [
        { text: 'OK', onPress: () => router.replace('/account') }
      ]);

      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error('❌ Lỗi kết nối:', error);
      Alert.alert('Lỗi', 'Không thể kết nối đến máy chủ');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Đổi mật khẩu</Text>
      </View>

      <Text style={styles.label}>🔐 Mật khẩu hiện tại</Text>
      <TextInput
        value={oldPassword}
        onChangeText={setOldPassword}
        style={styles.input}
        placeholder="Nhập mật khẩu hiện tại"
        secureTextEntry
      />

      <Text style={styles.label}>🔐 Mật khẩu mới</Text>
      <TextInput
        value={newPassword}
        onChangeText={setNewPassword}
        style={styles.input}
        placeholder="Nhập mật khẩu mới"
        secureTextEntry
      />

      <Text style={styles.label}>🔐 Xác nhận mật khẩu mới</Text>
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.input}
        placeholder="Nhập lại mật khẩu mới"
        secureTextEntry
      />

      <Button title="✅ Đổi mật khẩu" onPress={handleChangePassword} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#fff',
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
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
});
