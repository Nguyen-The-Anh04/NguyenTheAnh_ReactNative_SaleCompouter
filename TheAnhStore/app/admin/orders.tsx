import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const API_ORDER_URL = 'http://localhost:3000/api/orders';

const TRANG_THAI = {
  0: 'Chờ xác nhận',
  1: 'Đã xác nhận',
  2: 'Đang giao hàng',
  3: 'Giao thành công',
  4: 'Đã hủy',
};

export default function AdminOrderScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch(API_ORDER_URL);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('❌ Lỗi khi tải hóa đơn:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

interface Order {
  MaHoaDon: number;
  TenKhachHang: string;
  SoDienThoai: string;
  TongGia: number;
  DiaChi: string;
  HinhThucThanhToan: string;
  TrangThai: number;
}

  const updateStatus = async (orderId: number, newStatus: string) => {
  try {
    const res = await fetch(`${API_ORDER_URL}/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ TrangThai: parseInt(newStatus) }),
    });

    const data = await res.json();
    if (res.ok) {
      console.log('✅ Cập nhật thành công:', data);
      fetchOrders(); // Reload
    } else {
      console.warn('❌ Cập nhật thất bại:', data);
    }
  } catch (err) {
    console.error('❌ Lỗi khi cập nhật trạng thái:', err);
  }
};
const HINH_THUC_THANH_TOAN: Record<string, string> = {
  cod: 'Nhận hàng tại nhà',
  momo: 'Ví MoMo',
  banking: 'Chuyển khoản ngân hàng',
  // thêm nếu có
};



  const renderItem = ({ item }: { item: Order }) => (
  <View style={styles.card}>
    <Text style={styles.name}>KH: {item.TenKhachHang}</Text>
    <Text>SDT: {item.SoDienThoai}</Text>
    <Text>Tổng: {item.TongGia.toLocaleString()}₫</Text>
<Text>HTTT: {HINH_THUC_THANH_TOAN[item.HinhThucThanhToan] || item.HinhThucThanhToan}</Text>
    <Text>Địa chỉ: {item.DiaChi}</Text>

    <Text style={{ marginTop: 10 }}>Trạng thái:</Text>
   <Picker
      selectedValue={(item.TrangThai ?? 0).toString()}
      onValueChange={(value) => updateStatus(item.MaHoaDon, value)}
      style={styles.picker}>
      {Object.entries(TRANG_THAI).map(([key, label]) => (
      <Picker.Item key={key} label={label} value={key} />
    ))}
  </Picker>


  </View>
);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📦 Quản lý đơn hàng</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.MaHoaDon.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  picker: { height: 40, width: '100%' },
});
