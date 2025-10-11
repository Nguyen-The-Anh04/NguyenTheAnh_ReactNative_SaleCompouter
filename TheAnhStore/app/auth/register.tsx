import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { API_BASE } from '../../utils/api'; // ví dụ: http://192.168.x.x:3000

export default function RegisterScreen() {
  const router = useRouter();
  const [TenTaiKhoan, setTenTaiKhoan] = useState('');
  const [MatKhau, setMatKhau] = useState('');
  const [XacNhanMatKhau, setXacNhanMatKhau] = useState('');
  const [Email, setEmail] = useState('');
  const [HoTen, setHoTen] = useState('');
  const [DiaChi, setDiaChi] = useState('');

  const handleRegister = async () => {
    if (!TenTaiKhoan || !MatKhau || !XacNhanMatKhau || !Email || !HoTen) {
      Alert.alert('❌ Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (MatKhau !== XacNhanMatKhau) {
      Alert.alert('❌ Mật khẩu xác nhận không khớp');
      return;
    }

    try {
      const body = {
        TenTaiKhoan,
        MatKhau,
        Email,
        HoTen,
        DiaChi,
        LoaiTaiKhoanID: 2, // user thường
      };

      const res = await fetch(`${API_BASE}/api/taikhoan/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Đăng ký thất bại');

      Alert.alert('✅ Thành công', 'Tài khoản đã được tạo!');
      router.replace('/auth/login');
    } catch (err: any) {
      Alert.alert('❌ Lỗi', err.message || 'Không thể kết nối đến máy chủ');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Đăng ký tài khoản</Text>

      <TextInput style={styles.input} placeholder="Tên đăng nhập" value={TenTaiKhoan} onChangeText={setTenTaiKhoan} />
      <TextInput style={styles.input} placeholder="Mật khẩu" secureTextEntry value={MatKhau} onChangeText={setMatKhau} />
      <TextInput
        style={styles.input}
        placeholder="Xác nhận mật khẩu"
        secureTextEntry
        value={XacNhanMatKhau}
        onChangeText={setXacNhanMatKhau}
      />
      <TextInput style={styles.input} placeholder="Email" value={Email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Họ và tên" value={HoTen} onChangeText={setHoTen} />
      <TextInput style={styles.input} placeholder="Địa chỉ" value={DiaChi} onChangeText={setDiaChi} />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Đăng ký</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Đã có tài khoản?{' '}
        <Text style={styles.linkText} onPress={() => router.push('/auth/login')}>
          Đăng nhập
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#4da6ff',
    padding: 15,
    borderRadius: 6,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  footerText: { marginTop: 20, textAlign: 'center' },
  linkText: { color: 'blue' },
});
