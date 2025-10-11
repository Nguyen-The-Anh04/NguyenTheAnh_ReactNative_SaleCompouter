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
import  flashSaleProducts  from '../../data/products'; // dữ liệu tĩnh giống flash sale

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [extraImages, setExtraImages] = useState<string[]>([]);

  useEffect(() => {
    fetchProductById(Number(id))
      .then((data) => {
        // Ảnh chính
        const mainImg = `${API_BASE}/${data.HinhAnh.replace(/^\/+/, '')}`;
        setProduct({
          id: data.MaSanPham,
          name: data.TenSanPham,
          price: parseFloat(data.Gia),
          image: { uri: mainImg },
        });
        setSelectedImage(mainImg);

        // Ảnh phụ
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
      {/* Ảnh chính */}
      {selectedImage && <Image source={{ uri: selectedImage }} style={styles.image} />}

      {/* Slider ảnh phụ */}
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
    Được trang bị CPU {product.cpu || 'AMD Ryzen 7 5800H'} và RAM {product.ram || '16GB DDR4'}, máy xử lý mượt mà các tác vụ từ chơi game nặng đến thiết kế đồ họa chuyên nghiệp.{"\n\n"}
    Ổ cứng {product.storage || '512GB SSD NVMe'} giúp lưu trữ dữ liệu nhanh chóng và đáng tin cậy.{"\n\n"}
    Card đồ họa {product.vga || 'NVIDIA GeForce RTX 3060 6GB'} mang lại trải nghiệm chơi game sống động và đồ họa mượt mà.{"\n\n"}
    Màn hình {product.screen || '15.6 inch Full HD, 144Hz'} hiển thị sắc nét, màu sắc chính xác, nâng cao trải nghiệm khi giải trí và làm việc.{"\n\n"}
    Pin {product.battery || '90Wh, sạc nhanh 230W'} đảm bảo thời gian sử dụng lâu dài.{"\n\n"}
    Đây là sự lựa chọn lý tưởng cho học sinh, sinh viên, dân văn phòng và game thủ cần laptop cấu hình mạnh, thiết kế đẹp, giá cả hợp lý.
  </Text>
</View>

      {/* Sản phẩm tương tự */}
      <SimilarProducts
  products={flashSaleProducts.filter(p => p.id !== product.id)} // loại trừ chính sản phẩm
  onPressItem={(item) => {
    // chuyển sang chi tiết sản phẩm khác
    // nếu dùng expo-router:
  }}
/>


      <Button
        title="🛒 Thêm vào giỏ hàng"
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
