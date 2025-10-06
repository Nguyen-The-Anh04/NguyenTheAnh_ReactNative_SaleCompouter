import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, API_ORDER_URL } from "../../utils/config";
import { IMAGE_BASE_URL } from "../../utils/config";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  alreadyReviewed?: boolean;
}

interface Review {
  rating: number;
  comment: string;
}

const ReviewScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Record<number, Review>>({});
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<number | null>(null);

  // Lấy userId từ AsyncStorage
  useEffect(() => {
    const fetchUserId = async () => {
      const id = await AsyncStorage.getItem('userId');
      console.log("📌 AsyncStorage userId:", id);
      if (id) setUserId(Number(id));
      else setLoading(false);
    };
    fetchUserId();
  }, []);

  // Lấy danh sách sản phẩm đã mua
  useEffect(() => {
    if (!userId) {
      console.log("❌ userId chưa có -> không gọi API");
      return;
    }

    const fetchPurchasedProducts = async () => {
      try {
        const url = `${API_ORDER_URL}/api/orders/user/${userId}/products`;
        console.log("🔍 Gọi API:", url);

        const res = await fetch(url);
        if (!res.ok) throw new Error("Lỗi khi tải sản phẩm");

        const data = await res.json();
        console.log("✅ Dữ liệu sản phẩm:", data);
        setProducts(data);
      } catch (err) {
        console.error("❌ Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchasedProducts();
  }, [userId]);

  const handleChangeReview = (productId: number, field: 'rating' | 'comment', value: string) => {
    setReviews(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: field === 'rating' ? Number(value) : value,
      },
    }));
  };

  const submitReview = async (productId: number) => {
    const review = reviews[productId];
    if (!review || !review.rating) {
      Alert.alert('Lỗi', 'Vui lòng chọn đánh giá sao');
      return;
    }
    try {
          const res = await fetch(`${API_ORDER_URL}/api/danhgia`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        UserID: userId,
        SanPhamID: productId,
        SoSao: review.rating,
        NoiDung: review.comment || '',
      }),
    });


      if (!res.ok) throw new Error('Gửi đánh giá thất bại');

      Alert.alert('Thành công', 'Đánh giá đã được gửi');
      setProducts(prev =>
        prev.map(p => (p.id === productId ? { ...p, alreadyReviewed: true } : p))
      );
    } catch (err) {
      console.log("❌ Submit error:", err);
      Alert.alert('Lỗi', 'Gửi đánh giá thất bại');
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
<Image
  source={{ uri: `${IMAGE_BASE_URL}/${item.image}` }}
  resizeMode="cover"
  style={{ width: 120, height: 120 }}
/>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price.toLocaleString()} VNĐ</Text>

            {item.alreadyReviewed ? (
              <Text style={{ color: 'green', marginTop: 5 }}>Đã đánh giá</Text>
            ) : (
              <View style={styles.reviewForm}>
                <Text>Đánh giá sao (1-5):</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  maxLength={1}
                  placeholder="1-5"
                  value={reviews[item.id]?.rating?.toString() || ''}
                  onChangeText={text => handleChangeReview(item.id, 'rating', text)}
                />
                <TextInput
                  style={[styles.input, { height: 60 }]}
                  placeholder="Nhận xét"
                  multiline
                  value={reviews[item.id]?.comment || ''}
                  onChangeText={text => handleChangeReview(item.id, 'comment', text)}
                />
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => submitReview(item.id)}
                >
                  <Text style={styles.buttonText}>Gửi đánh giá</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={<Text>Bạn chưa mua sản phẩm nào</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  productCard: { marginBottom: 20, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  image: { width: '100%', height: 150, resizeMode: 'contain', borderRadius: 8 },
  name: { fontSize: 16, fontWeight: 'bold', marginVertical: 5 },
  price: { fontSize: 14, color: '#333' },
  reviewForm: { marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginTop: 5 },
  button: { marginTop: 5, backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});

export default ReviewScreen;
