// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Button } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useRouter } from 'expo-router';

// export default function AccountScreen() {
//   const [user, setUser] = useState<any>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const storedUser = await AsyncStorage.getItem('user');
//         if (storedUser) setUser(JSON.parse(storedUser));
//       } catch (err) {
//         console.log('❌ Lỗi khi load user:', err);
//       }
//     };
//     loadUser();
//   }, []);

//   if (!user)
//     return <Text style={styles.loading}>Đang tải thông tin người dùng...</Text>;

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>👤 Thông tin tài khoản</Text>

//       <Text style={styles.label}>
//         Tên đăng nhập: <Text style={styles.bold}>{user.username}</Text>
//       </Text>
//       <Text style={styles.label}>
//         Email: <Text style={styles.bold}>{user.email}</Text>
//       </Text>

//       {user.name && (
//         <Text style={styles.label}>
//           Họ tên: <Text style={styles.bold}>{user.name}</Text>
//         </Text>
//       )}

//       {user.SoDienThoai && (
//         <Text style={styles.label}>
//           SĐT: <Text style={styles.bold}>{user.SoDienThoai}</Text>
//         </Text>
//       )}

//       {user.DiaChi && (
//         <Text style={styles.label}>
//           Địa chỉ: <Text style={styles.bold}>{user.DiaChi}</Text>
//         </Text>
//       )}

//       <Button
//         title="✏️ Chỉnh sửa thông tin"
//         onPress={() => router.push('/edit-account')}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   loading: { marginTop: 50, textAlign: 'center', fontSize: 16 },
//   title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
//   label: { fontSize: 16, marginBottom: 10 },
//   bold: { fontWeight: 'bold' },
// });

//BẢN TÍCH XU
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ActivityIndicator, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AccountScreen() {
  const [user, setUser] = useState<any>(null);
  const [xu, setXu] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          if (parsedUser.id) {
            fetchXu(parsedUser.id);
          } else {
            console.warn("⚠️ Không có id trong user:", parsedUser);
            setLoading(false);
          }
        }
      } catch (err) {
        console.log('❌ Lỗi khi load user:', err);
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const fetchXu = async (maTaiKhoan: number) => {
    try {
      const response = await fetch(`http://localhost:3000/api/taikhoan/${maTaiKhoan}/xu`);
      if (!response.ok) throw new Error('Không thể tải xu');
      const data = await response.json();
      setXu(data.tichXu || 0);
    } catch (error) {
      console.log('❌ Lỗi khi lấy xu:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user)
    return <Text style={styles.loading}>Đang tải thông tin người dùng...</Text>;

  return (
    <View style={styles.container}>
      {/* Góc phải trên: Tích xu */}
      <TouchableOpacity style={styles.coinContainer}>
        <Ionicons name="logo-bitcoin" size={24} color="#FFD700" />
        {loading ? (
          <ActivityIndicator size="small" color="#FFD700" style={{ marginLeft: 5 }} />
        ) : (
          <Text style={styles.coinText}>+{xu} xu</Text>
        )}
      </TouchableOpacity>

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

      {user.soDienThoai && (
        <Text style={styles.label}>
          SĐT: <Text style={styles.bold}>{user.soDienThoai}</Text>
        </Text>
      )}

      {user.diaChi && (
        <Text style={styles.label}>
          Địa chỉ: <Text style={styles.bold}>{user.diaChi}</Text>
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
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  loading: { marginTop: 50, textAlign: 'center', fontSize: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, marginTop: 20 },
  label: { fontSize: 16, marginBottom: 10 },
  bold: { fontWeight: 'bold' },

  coinContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8DC',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  coinText: {
    marginLeft: 6,
    color: '#DAA520',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
