import { useRouter } from 'expo-router'; // ← THÊM DÒNG NÀY
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  image: any;
  category: string;
};

type Props = {
  title: string;
  products: Product[];
};

export default function ProductSlider({ title, products }: Props) {
  const router = useRouter(); // ← THÊM DÒNG NÀY

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <FlatList
        data={products}
        horizontal
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/product/${item.id}`)} // ← ĐIỀU HƯỚNG NÈ
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
            <Text style={styles.price}>{item.price.toLocaleString()}₫</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
  
}
const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 12,
    paddingHorizontal: 12,
    color: '#0a2f5c', // xanh đậm
    backgroundColor: '#e6f0ff', // nền xanh nhạt
    borderLeftWidth: 4,
    borderLeftColor: '#1e90ff',
  },
  card: {
    width: 150,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
    borderRadius: 6,
    backgroundColor: '#f8f8f8',
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  price: {
    fontSize: 13,
    color: '#2196F3',
    fontWeight: '600',
    marginTop: 2,
  },
});
