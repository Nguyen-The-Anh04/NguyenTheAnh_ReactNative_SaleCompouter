import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { API_BASE_URL, IMAGE_BASE_URL } from '../../utils/config';

// Trạng thái đơn hàng
const TRANG_THAI = {
  0: 'Chờ xác nhận',
  1: 'Đã xác nhận',
  2: 'Đang giao',
  3: 'Giao thành công',
  4: 'Đã hủy',
} as const;

// Màu tương ứng trạng thái
const COLORS = {
  0: 'gray',
  1: 'blue',
  2: 'orange',
  3: 'green',
  4: 'red',
} as const;

// Tab lọc
const TABS: { label: string; value: number | 'all' }[] = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Chờ xác nhận', value: 0 },
  { label: 'Đang giao', value: 2 },
  { label: 'Đã hủy', value: 4 },
];

// Interfaces
interface OrderItem {
  id: number | string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  MaHoaDon: number;
  TenKhachHang: string;
  SoDienThoai: string;
  TongGia: number;
  DiaChi: string;
  HinhThucThanhToan: string;
  TrangThai: number | null;
  NgayTao: string;
  items: OrderItem[];
}

export default function UserOrderScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<number | 'all'>('all');
  const router = useRouter();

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

        const res = await fetch(`${API_BASE_URL}/api/orders/user/${userId}`);
        if (!res.ok) throw new Error('Lỗi khi gọi API đơn hàng');

        const data: Order[] = await res.json();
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

  const handleCancelOrder = async (orderId: number) => {
    console.log('Click nút hủy đơn:', orderId);

    let isConfirmed = false;

    if (Platform.OS === 'web') {
      isConfirmed = window.confirm('Bạn có chắc muốn hủy đơn hàng này?');
    } else {
      isConfirmed = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'Xác nhận hủy đơn',
          'Bạn có chắc muốn hủy đơn hàng này?',
          [
            { text: 'Không', style: 'cancel', onPress: () => resolve(false) },
            { text: 'Có', onPress: () => resolve(true) },
          ],
          { cancelable: true }
        );
      });
    }

    if (!isConfirmed) return;

    console.log('Đang gọi API hủy đơn:', orderId);

    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ TrangThai: 4 }),
      });

      const data = await res.json();
      console.log('Kết quả API:', data);

      if (!res.ok) throw new Error(data.message || 'Hủy đơn thất bại');

      setOrders(prev =>
        prev.map(order =>
          order.MaHoaDon === orderId ? { ...order, TrangThai: 4 } : order
        )
      );

      if (selectedTab !== 'all' && selectedTab !== 4) {
        setSelectedTab('all');
      }

      Platform.OS === 'web'
        ? alert('✅ Đã hủy đơn hàng')
        : Alert.alert('✅ Đã hủy đơn hàng');
    } catch (error: any) {
      console.error('Lỗi khi hủy đơn:', error);
      Platform.OS === 'web'
        ? alert('❌ Lỗi khi hủy đơn: ' + error.message)
        : Alert.alert('❌ Lỗi khi hủy đơn', error.message);
    }
  };

  const filteredOrders =
    selectedTab === 'all'
      ? orders
      : orders.filter(order => order.TrangThai === selectedTab);

  const renderItem = ({ item }: { item: Order }) => {
    const statusKey = (item.TrangThai ?? 0) as keyof typeof TRANG_THAI;

    return (
      <View style={styles.card}>
        <Text style={styles.label}>Mã đơn: #{item.MaHoaDon}</Text>
        <Text>Ngày tạo: {new Date(item.NgayTao).toLocaleDateString()}</Text>

        <ScrollView style={{ marginTop: 10 }}>
          {item.items?.map(product => (
            <View key={product.id} style={styles.productRow}>
              <Image
                source={{ uri: `${IMAGE_BASE_URL}/${product.image.replace(/^\/?img\//, 'img/')}` }}
                style={styles.productImage}
              />

              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text>Số lượng: {product.quantity}</Text>
                <Text>Giá: {product.price.toLocaleString()} ₫</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.total}>
          Tổng tiền: {item.TongGia.toLocaleString()} ₫
        </Text>

        {item.TrangThai === 0 && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => handleCancelOrder(item.MaHoaDon)}
          >
            <Text style={styles.cancelButtonText}>Hủy đơn</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.status, { color: COLORS[statusKey] }]}>
          {TRANG_THAI[statusKey]}
        </Text>
      </View>
    );
  };

  if (loading)
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.label}
            style={[styles.tab, selectedTab === tab.value && styles.activeTab]}
            onPress={() => setSelectedTab(tab.value)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab.value && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredOrders.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          Không có đơn hàng nào
        </Text>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={item => item.MaHoaDon.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
  },
  tab: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  activeTab: { backgroundColor: '#FF4500' },
  tabText: { color: '#555' },
  activeTabText: { color: '#fff', fontWeight: 'bold' },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    margin: 10,
    backgroundColor: '#f9f9f9',
  },
  label: { fontWeight: 'bold', fontSize: 16 },
  productRow: { flexDirection: 'row', marginVertical: 5 },
  productImage: { width: 60, height: 60, resizeMode: 'contain', borderRadius: 5 },
  productName: { fontWeight: 'bold', fontSize: 14 },
  total: { marginTop: 8, fontWeight: 'bold', fontSize: 16 },
  cancelButton: {
    backgroundColor: '#FF0000',
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 8,
    alignItems: 'center',
  },
  cancelButtonText: { color: '#fff', fontWeight: 'bold' },
  status: { marginTop: 6, fontWeight: 'bold' },
});
