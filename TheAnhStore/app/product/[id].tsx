import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { API_BASE, fetchProductById } from '../../utils/api';
import SimilarProducts from '../../components/SimilarProducts';
import flashSaleProducts from '../../data/products';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [extraImages, setExtraImages] = useState<string[]>([]);

  useEffect(() => {
    fetchProductById(Number(id))
      .then((data) => {
        const mainImg = `${API_BASE}/${data.HinhAnh.replace(/^\/+/, '')}`;
        setProduct({
          id: data.MaSanPham,
          name: data.TenSanPham,
          price: parseFloat(data.Gia),
          image: { uri: mainImg },
          stock: data.SoLuong || 0,
          sold: data.DaBan || 0,
          cpu: data.CPU,
          ram: data.RAM,
          storage: data.Storage,
          vga: data.VGA,
          screen: data.Screen,
          battery: data.Battery,
        });
        setSelectedImage(mainImg);

        const subImages = (data.HinhAnhPhu || []).map((img: string) =>
          `${API_BASE}/${img.replace(/^\/+/, '')}`
        );
        setExtraImages(subImages);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <Text>⏳ Đang tải sản phẩm...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {selectedImage && <Image source={{ uri: selectedImage }} style={styles.image} />}

      <FlatList
        data={extraImages}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ marginVertical: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedImage(item)}>
            <Image source={{ uri: item }} style={styles.extraImage} />
          </TouchableOpacity>
        )}
      />

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price.toLocaleString()}₫</Text>

      {/* Số lượng & đã bán */}
      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        <Text style={{ fontSize: 14, color: '#666', marginRight: 12 }}>
          Còn: {product.stock}
        </Text>
        <Text style={{ fontSize: 14, color: 'red' }}>
          Đã bán: {product.sold}
        </Text>
      </View>
      {product.stock === 0 && (
        <Text style={{ color: 'red', fontWeight: 'bold', marginBottom: 8 }}>Hết hàng</Text>
      )}

      {/* ⭐ Đánh giá */}
      <View style={styles.ratingRow}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <Ionicons key={idx} name="star" size={20} color="#FFD700" />
        ))}
        <Text style={{ marginLeft: 6, color: '#444' }}>(120 lượt đánh giá)</Text>
      </View>

      {/* Thông số kỹ thuật */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          <MaterialIcons name="build" size={18} color="#1e90ff" /> Thông số kỹ thuật
        </Text>
        <Text style={styles.text}>• CPU: {product.cpu || 'AMD Ryzen 7 5800H'}</Text>
        <Text style={styles.text}>• RAM: {product.ram || '16GB DDR4'}</Text>
        <Text style={styles.text}>• Ổ cứng: {product.storage || '512GB SSD NVMe'}</Text>
        <Text style={styles.text}>• Card đồ họa: {product.vga || 'NVIDIA GeForce RTX 3060 6GB'}</Text>
        <Text style={styles.text}>• Màn hình: {product.screen || '15.6 inch Full HD, 144Hz'}</Text>
        <Text style={styles.text}>• Pin: {product.battery || '90Wh, sạc nhanh 230W'}</Text>
      </View>

      {/* Mô tả sản phẩm */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          <Ionicons name="information-circle-outline" size={18} color="#1e90ff" /> Mô tả sản phẩm
        </Text>
        <Text style={styles.text}>
          {product.name} là laptop gaming mạnh mẽ dành cho game thủ và dân đồ họa.{"\n\n"}
          Được trang bị CPU {product.cpu} và RAM {product.ram}, xử lý mượt mà các tác vụ nặng.{"\n\n"}
          Ổ cứng {product.storage} giúp lưu trữ nhanh và đáng tin cậy.{"\n\n"}
          Card đồ họa {product.vga} mang lại trải nghiệm chơi game sống động.{"\n\n"}
          Màn hình {product.screen} hiển thị sắc nét, màu chính xác.{"\n\n"}
          Pin {product.battery} đảm bảo thời gian sử dụng lâu dài.
        </Text>
      </View>

      {/* Sản phẩm tương tự */}
      <SimilarProducts
        products={flashSaleProducts.filter(p => p.id !== product.id)}
        onPressItem={(item) => {}}
      />

      <Button
        title={product.stock === 0 ? "Hết hàng" : "🛒 Thêm vào giỏ hàng"}
        disabled={product.stock === 0}
        onPress={() => {
          addToCart(product);
          Alert.alert('Thành công', 'Đã thêm sản phẩm vào giỏ hàng!');
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  image: { width: '100%', height: 280, resizeMode: 'contain', borderRadius: 10, marginBottom: 12 },
  extraImage: { width: 80, height: 80, resizeMode: 'contain', marginRight: 10, borderRadius: 6, borderWidth: 1, borderColor: '#ddd' },
  name: { fontSize: 20, fontWeight: 'bold', color: '#0a2f5c', marginBottom: 8 },
  price: { fontSize: 18, color: '#e53935', fontWeight: '700', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#1e90ff' },
  text: { fontSize: 14, lineHeight: 20, color: '#444' },
});
