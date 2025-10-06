import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { API_BASE } from '../../utils/api'; // đúng đường dẫn của bạn

// ✅ Các trạng thái đơn hàng
const TRANG_THAI: Record<number, string> = {
  0: '🕐 Chờ xác nhận',
  1: '✅ Đã xác nhận',
  2: '🚚 Đang giao hàng',
  3: '🎉 Giao thành công',
  4: '❌ Đã hủy',
};

// ✅ Màu sắc trạng thái
const COLORS: Record<number, string> = {
  0: 'gray',
  1: 'blue',
  2: 'orange',
  3: 'green',
  4: 'red',
};

// ✅ Interface đơn hàng
interface Order {
  MaHoaDon: number;
  TenKhachHang: string;
  SoDienThoai: string;
  TongGia: number;
  DiaChi: string;
  HinhThucThanhToan: string;
  TrangThai: number | null;
  NgayTao: string;
}

export default function UserOrderScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // ✅ Tải user và đơn hàng của user đó
  useEffect(() => {
    const fetchUserOrders = async () => {
  try {
    const storedUser = await AsyncStorage.getItem('user');
    if (!storedUser) {
      Alert.alert('⚠️ Bạn cần đăng nhập để xem đơn hàng');
      router.replace('/auth/login');
      return;
    }

    const user = JSON.parse(storedUser);
const userId = user?.id;
if (!userId) {
  Alert.alert('❌ Không lấy được thông tin người dùng');
  router.replace('/auth/login');
  return;
}

    const res = await fetch(`${API_BASE}/api/orders/user/${userId}`);
    if (!res.ok) {
      throw new Error('Lỗi khi gọi API đơn hàng');
    }

    const data = await res.json();
    setOrders(data);
  } catch (error) {
    console.error('❌ Lỗi khi tải đơn hàng:', error);
    Alert.alert('Lỗi khi tải đơn hàng. Vui lòng thử lại sau.');
  } finally {
    setLoading(false);
  }
};


    fetchUserOrders();
  }, []);

  // ✅ Giao diện từng đơn hàng
  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <Text style={styles.label}>Mã đơn: #{item.MaHoaDon}</Text>
      <Text>Ngày tạo: {new Date(item.NgayTao).toLocaleDateString()}</Text>
      <Text>Khách hàng: {item.TenKhachHang}</Text>
      <Text>SĐT: {item.SoDienThoai}</Text>
      <Text>Địa chỉ: {item.DiaChi}</Text>
      <Text>Thanh toán: {item.HinhThucThanhToan}</Text>
      <Text>Tổng cộng: {item.TongGia.toLocaleString()} ₫</Text>
      <Text style={[styles.status, { color: COLORS[item.TrangThai ?? 0] }]}>
        {TRANG_THAI[item.TrangThai ?? 0]}
      </Text>
    </View>
  );

  if (loading)
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛒 Đơn hàng của bạn</Text>
      {orders.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          Bạn chưa có đơn hàng nào.
        </Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.MaHoaDon.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  label: { fontWeight: 'bold', fontSize: 16 },
  status: {
    marginTop: 10,
    fontWeight: 'bold',
  },
});
