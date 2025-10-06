// app/admin/dashboard.tsx
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, Entypo, FontAwesome } from '@expo/vector-icons';

export default function AdminDashboard() {
  const router = useRouter();

  const features = [
    { label: 'Người dùng', icon: <Ionicons name="person-circle" size={24} />, route: '/admin/users' },
    { label: 'Danh mục', icon: <MaterialIcons name="category" size={24} />, route: '/admin/categories' },
    { label: 'Sản phẩm', icon: <Entypo name="shop" size={24} />, route: '/admin/products' },
    { label: 'Đơn hàng', icon: <MaterialIcons name="assignment" size={24} />, route: '/admin/orders' },
    { label: 'Đánh giá', icon: <FontAwesome name="star" size={24} />, route: '/admin/ratings' },
    { label: 'Bình luận', icon: <Ionicons name="chatbubble-ellipses" size={24} />, route: '/admin/comments' },
    { label: 'Biểu đồ', icon: <Ionicons name="bar-chart" size={24} />, route: '/admin/chart' },
    { label: 'Thoát', icon: <Ionicons name="log-out" size={24} />, route: '/auth/login' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>ADMIN</Text>
      <View style={styles.grid}>
        {features.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
           onPress={() => router.push(item.route as any)}
          >
            {item.icon}
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  card: {
    width: '47%', // hai ô mỗi hàng
    aspectRatio: 1, // làm vuông khối
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 3,
  },
  label: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
