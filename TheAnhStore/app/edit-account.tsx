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
import { API_BASE } from '../utils/api';

interface User {
  id: number;
  TenTaiKhoan: string;
  Email: string;
  HoTen?: string;
  LoaiTaiKhoanID: number;
  SoDienThoai?: string;
  DiaChi?: string;
}

export default function EditAccountScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [TenTaiKhoan, setTenTaiKhoan] = useState('');
  const [Email, setEmail] = useState('');
  const [HoTen, setHoTen] = useState('');
  const [SoDienThoai, setSoDienThoai] = useState('');
  const [DiaChi, setDiaChi] = useState('');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          setUser(parsed);
          setTenTaiKhoan(parsed.TenTaiKhoan || '');
          setEmail(parsed.Email || '');
          setHoTen(parsed.HoTen || '');
          setSoDienThoai(parsed.SoDienThoai || '');
          setDiaChi(parsed.DiaChi || '');
        }
      } catch {
        Alert.alert('❌ Lỗi', 'Không thể tải thông tin người dùng');
      }
    };
    loadUser();
  }, []);

  const handleSave = async () => {
    if (!user) return;

    try {
      const body = {
        TenTaiKhoan,
        Email,
        HoTen,
        LoaiTaiKhoanID: user.LoaiTaiKhoanID,
        SoDienThoai,
        DiaChi,
      };

      const res = await fetch(`${API_BASE}/api/taikhoan/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Cập nhật thất bại');

      const updatedUser = { ...user, ...body };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));

      Alert.alert('✅ Thành công', 'Thông tin đã được cập nhật!');
      router.replace('/account');
    } catch (err: any) {
      Alert.alert('❌ Lỗi', err.message || 'Có lỗi xảy ra');
    }
  };

  if (!user)
    return (
      <View style={styles.center}>
        <Text>Đang tải thông tin người dùng...</Text>
      </View>
    );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/account')}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Chỉnh sửa thông tin</Text>
      </View>

      <Text style={styles.label}>Tên đăng nhập</Text>
      <TextInput value={TenTaiKhoan} onChangeText={setTenTaiKhoan} style={styles.input} />

      <Text style={styles.label}>Email</Text>
      <TextInput value={Email} onChangeText={setEmail} style={styles.input} />

      <Text style={styles.label}>Họ tên</Text>
      <TextInput value={HoTen} onChangeText={setHoTen} style={styles.input} />

      <Text style={styles.label}>Số điện thoại</Text>
      <TextInput value={SoDienThoai} onChangeText={setSoDienThoai} style={styles.input} keyboardType="phone-pad" />

      <Text style={styles.label}>Địa chỉ</Text>
      <TextInput value={DiaChi} onChangeText={setDiaChi} style={styles.input} />

      <TouchableOpacity style={styles.passwordButton} onPress={() => router.push('/change-password')}>
        <Text style={styles.passwordButtonText}>🔐 Đổi mật khẩu</Text>
      </TouchableOpacity>

      <Button title="💾 Lưu thay đổi" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  headerText: { fontSize: 20, fontWeight: 'bold', marginLeft: 12 },
  label: { fontSize: 14, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 14 },
  passwordButton: { marginVertical: 20, alignItems: 'center' },
  passwordButtonText: { color: '#007bff', fontWeight: 'bold', fontSize: 16 },
});
