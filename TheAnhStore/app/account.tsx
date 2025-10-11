import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function AccountScreen() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (err) {
        console.log('❌ Lỗi khi load user:', err);
      }
    };
    loadUser();
  }, []);

  if (!user)
    return <Text style={styles.loading}>Đang tải thông tin người dùng...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Thông tin tài khoản</Text>

      <Text style={styles.label}>
        Tên đăng nhập: <Text style={styles.bold}>{user.username}</Text>
      </Text>
      <Text style={styles.label}>
        Email: <Text style={styles.bold}>{user.email}</Text>
      </Text>

      {user.name && (
        <Text style={styles.label}>
          Họ tên: <Text style={styles.bold}>{user.name}</Text>
        </Text>
      )}

      {user.SoDienThoai && (
        <Text style={styles.label}>
          SĐT: <Text style={styles.bold}>{user.SoDienThoai}</Text>
        </Text>
      )}

      {user.DiaChi && (
        <Text style={styles.label}>
          Địa chỉ: <Text style={styles.bold}>{user.DiaChi}</Text>
        </Text>
      )}

      <Button
        title="✏️ Chỉnh sửa thông tin"
        onPress={() => router.push('/edit-account')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  loading: { marginTop: 50, textAlign: 'center', fontSize: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 10 },
  bold: { fontWeight: 'bold' },
});
