// components/SimilarProducts.tsx
import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  image: any;
};

type Props = {
  products: Product[];
  onPressItem?: (product: Product) => void;
};

export default function SimilarProducts({ products, onPressItem }: Props) {
  return (
    <View style={styles.container}>
<Text style={[styles.title, { backgroundColor: '#417dffff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }]}>
  🔥 Sản phẩm tương tự
</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {products.slice(0, 8).map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.productBox}
            onPress={() => onPressItem && onPressItem(item)}
          >
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price.toLocaleString()}₫</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffffff',
    marginBottom: 10,
  },
  productBox: {
    width: 120,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  image: { width: 100, height: 100, borderRadius: 6 },
  name: { fontSize: 13, fontWeight: '500', marginTop: 6, textAlign: 'center', color: '#333' },
  price: { color: '#E53935', fontWeight: 'bold', marginTop: 4, fontSize: 13 },
});
