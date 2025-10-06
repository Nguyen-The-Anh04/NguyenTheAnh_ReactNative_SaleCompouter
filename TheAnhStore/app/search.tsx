// app/search.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number;
  HinhAnh: string;
  HinhAnhPhu: string[];
};

export default function SearchScreen() {
  const { keyword } = useLocalSearchParams<{ keyword: string }>();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!keyword) return;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:3000/api/products/search?q=${encodeURIComponent(keyword)}`);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('❌ Lỗi khi fetch sản phẩm:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword]);

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/product/${item.MaSanPham}`)}
    >
<Image
  source={{ uri: `http://localhost:3000/${item.HinhAnh}` }}
  style={styles.image}
/>
      <View style={styles.info}>
        <Text style={styles.name}>{item.TenSanPham}</Text>
        <Text style={styles.price}>{item.Gia.toLocaleString()}₫</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kết quả tìm kiếm cho: "{keyword}"</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
      ) : products.length === 0 ? (
        <Text style={styles.notFound}>Không tìm thấy sản phẩm</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.MaSanPham.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  notFound: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
  },
  card: {
  flexDirection: 'row',
  marginBottom: 12,
  borderWidth: 0,        // bỏ viền
  borderRadius: 8,
  overflow: 'hidden',
  backgroundColor: '#fafafa',
},

  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 8,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    marginTop: 6,
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
});
