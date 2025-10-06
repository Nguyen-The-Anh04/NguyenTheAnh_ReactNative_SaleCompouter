// app/settings.tsx
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleConfirm = () => {
    if (!phone || !address) {
      alert('Vui lòng nhập số điện thoại và địa chỉ!');
      return;
    }
    alert('Cập nhật thành công!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin người dùng</Text>
      <TextInput style={styles.input} placeholder="Số điện thoại" value={phone} onChangeText={setPhone} />
      <TextInput style={styles.input} placeholder="Địa chỉ" value={address} onChangeText={setAddress} />

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Xác nhận</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 15 },
  button: { backgroundColor: '#ffa500', padding: 15, borderRadius: 6 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});
