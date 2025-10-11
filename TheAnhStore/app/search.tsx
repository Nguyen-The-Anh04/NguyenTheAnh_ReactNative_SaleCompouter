// // app/search.tsx
// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { useRouter } from 'expo-router';
// import { useLocalSearchParams } from 'expo-router';

// type Product = {
//   MaSanPham: number;
//   TenSanPham: string;
//   Gia: number;
//   HinhAnh: string;
//   HinhAnhPhu: string[];
// };

// export default function SearchScreen() {
//   const { keyword } = useLocalSearchParams<{ keyword: string }>();
//   const router = useRouter();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!keyword) return;

//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(`http://localhost:3000/api/products/search?q=${encodeURIComponent(keyword)}`);
//         const data = await res.json();
//         setProducts(data);
//       } catch (error) {
//         console.error('❌ Lỗi khi fetch sản phẩm:', error);
//         setProducts([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [keyword]);

//   const renderItem = ({ item }: { item: Product }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => router.push(`/product/${item.MaSanPham}`)}
//     >
// <Image
//   source={{ uri: `http://localhost:3000/${item.HinhAnh}` }}
//   style={styles.image}
// />
//       <View style={styles.info}>
//         <Text style={styles.name}>{item.TenSanPham}</Text>
//         <Text style={styles.price}>{item.Gia.toLocaleString()}₫</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Kết quả tìm kiếm cho: "{keyword}"</Text>

//       {loading ? (
//         <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
//       ) : products.length === 0 ? (
//         <Text style={styles.notFound}>Không tìm thấy sản phẩm</Text>
//       ) : (
//         <FlatList
//           data={products}
//           keyExtractor={(item) => item.MaSanPham.toString()}
//           renderItem={renderItem}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 12,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   notFound: {
//     marginTop: 20,
//     textAlign: 'center',
//     fontSize: 16,
//     color: '#888',
//   },
//   card: {
//   flexDirection: 'row',
//   marginBottom: 12,
//   borderWidth: 0,        // bỏ viền
//   borderRadius: 8,
//   overflow: 'hidden',
//   backgroundColor: '#fafafa',
// },

//   image: {
//     width: 100,
//     height: 100,
//   },
//   info: {
//     flex: 1,
//     padding: 8,
//     justifyContent: 'center',
//   },
//   name: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   price: {
//     marginTop: 6,
//     fontSize: 14,
//     color: '#2196F3',
//     fontWeight: '600',
//   },
// });


// app/search.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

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
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState<'default' | 'asc' | 'desc'>('default');

  // 🔍 Gọi API tìm kiếm theo tên hoặc giá
  useEffect(() => {
    if (!keyword) return;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost:3000/api/products/search?q=${encodeURIComponent(keyword)}`
        );
        const data = await res.json();
        setProducts(data);
        setFiltered(data);
      } catch (error) {
        console.error('❌ Lỗi khi fetch sản phẩm:', error);
        setProducts([]);
        setFiltered([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword]);

  // 🔄 Khi đổi kiểu sắp xếp
  useEffect(() => {
    if (sortType === 'asc') {
      setFiltered([...products].sort((a, b) => a.Gia - b.Gia));
    } else if (sortType === 'desc') {
      setFiltered([...products].sort((a, b) => b.Gia - a.Gia));
    } else {
      setFiltered(products);
    }
  }, [sortType, products]);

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
      <Text style={styles.title}>Kết quả tìm kiếm cho: “{keyword}”</Text>

      {/* 🔽 Bộ lọc sắp xếp */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[
            styles.filterBtn,
            sortType === 'default' && styles.filterBtnActive,
          ]}
          onPress={() => setSortType('default')}
        >
          <Text
            style={[
              styles.filterText,
              sortType === 'default' && styles.filterTextActive,
            ]}
          >
            Mặc định
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterBtn, sortType === 'asc' && styles.filterBtnActive]}
          onPress={() => setSortType('asc')}
        >
          <Text
            style={[
              styles.filterText,
              sortType === 'asc' && styles.filterTextActive,
            ]}
          >
            Giá ưu đãi ↑
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterBtn, sortType === 'desc' && styles.filterBtnActive]}
          onPress={() => setSortType('desc')}
        >
          <Text
            style={[
              styles.filterText,
              sortType === 'desc' && styles.filterTextActive,
            ]}
          >
            Giá tốt ↓
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
      ) : filtered.length === 0 ? (
        <Text style={styles.notFound}>Không tìm thấy sản phẩm</Text>
      ) : (
        <FlatList
          data={filtered}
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
    marginBottom: 8,
  },
  notFound: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterBtnActive: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  card: {
    flexDirection: 'row',
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#fafafa',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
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
    color: '#333',
  },
  price: {
    marginTop: 6,
    fontSize: 14,
    color: '#E53935',
    fontWeight: '600',
  },
});
