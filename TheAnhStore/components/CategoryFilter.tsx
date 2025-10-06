import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { API_BASE, fetchProducts } from "../utils/api";
import ProductSlider from "./ProductSlider";

type Product = {
  id: number;
  name: string;
  price: number;
  image: { uri: string };
  category: string;
};

const categories = [
  {
    id: "pc",
    name: "PC",
    image: "http://localhost:3000/img/danhmuc/pc.png"
  },
  {
    id: "laptop",
    name: "Laptop",
    image: "http://localhost:3000/img/danhmuc/laptop.png"
  },
  {
    id: "mouse",
    name: "Chuột",
    image: "http://localhost:3000/img/danhmuc/mouse.png"
  },
  {
    id: "keyboard",
    name: "Bàn phím",
    image: "http://localhost:3000/img/danhmuc/keyboard.png"
  },
  {
    id: "headphone",
    name: "Tai nghe",
    image: "http://localhost:3000/img/danhmuc/headphone.png"
  },
  { id: "gaming", name: "Gaming Gear", image: "https://picsum.photos/100?random=7" },
  { id: "ssd", name: "Ổ cứng SSD", image: "https://picsum.photos/100?random=8" },
  { id: "hdd", name: "HDD", image: "https://picsum.photos/100?random=9" },
  { id: "monitor", name: "Màn hình", image: "https://picsum.photos/100?random=10" },

  // 🔽 Thêm 50 danh mục mới
  { id: "printer", name: "Máy in", image: "https://picsum.photos/100?random=11" },
  { id: "scanner", name: "Máy scan", image: "https://picsum.photos/100?random=12" },
  { id: "tablet", name: "Máy tính bảng", image: "https://picsum.photos/100?random=13" },
  { id: "phone", name: "Điện thoại", image: "https://picsum.photos/100?random=14" },
  { id: "camera", name: "Camera", image: "https://picsum.photos/100?random=15" },
  { id: "smartwatch", name: "Đồng hồ thông minh", image: "https://picsum.photos/100?random=16" },
  { id: "router", name: "Router Wifi", image: "https://picsum.photos/100?random=17" },
  { id: "projector", name: "Máy chiếu", image: "https://picsum.photos/100?random=18" },
  { id: "speaker", name: "Loa", image: "https://picsum.photos/100?random=19" },
  { id: "mic", name: "Micro", image: "https://picsum.photos/100?random=20" },

  { id: "cooling", name: "Tản nhiệt", image: "https://picsum.photos/100?random=21" },
  { id: "gpu", name: "Card đồ họa", image: "https://picsum.photos/100?random=22" },
  { id: "cpu", name: "Bộ vi xử lý", image: "https://picsum.photos/100?random=23" },
  { id: "ram", name: "RAM", image: "https://picsum.photos/100?random=24" },
  { id: "psu", name: "Nguồn máy tính", image: "https://picsum.photos/100?random=25" },
  { id: "case", name: "Vỏ case", image: "https://picsum.photos/100?random=26" },
  { id: "mobo", name: "Mainboard", image: "https://picsum.photos/100?random=27" },
  { id: "keyboard-mech", name: "Bàn phím cơ", image: "https://picsum.photos/100?random=28" },
  { id: "keyboard-office", name: "Bàn phím văn phòng", image: "https://picsum.photos/100?random=29" },
  { id: "mouse-wireless", name: "Chuột không dây", image: "https://picsum.photos/100?random=30" },

  { id: "mouse-gaming", name: "Chuột gaming", image: "https://picsum.photos/100?random=31" },
  { id: "headset-wireless", name: "Tai nghe không dây", image: "https://picsum.photos/100?random=32" },
  { id: "headset-wired", name: "Tai nghe có dây", image: "https://picsum.photos/100?random=33" },
  { id: "monitor-4k", name: "Màn hình 4K", image: "https://picsum.photos/100?random=34" },
  { id: "monitor-ultra", name: "Màn hình UltraWide", image: "https://picsum.photos/100?random=35" },
  { id: "chair", name: "Ghế gaming", image: "https://picsum.photos/100?random=36" },
  { id: "desk", name: "Bàn gaming", image: "https://picsum.photos/100?random=37" },
  { id: "vr", name: "Kính VR", image: "https://picsum.photos/100?random=38" },
  { id: "dock", name: "Dock sạc", image: "https://picsum.photos/100?random=39" },
  { id: "charger", name: "Sạc dự phòng", image: "https://picsum.photos/100?random=40" },

  { id: "usb", name: "USB", image: "https://picsum.photos/100?random=41" },
  { id: "hubs", name: "USB Hub", image: "https://picsum.photos/100?random=42" },
  { id: "sdcard", name: "Thẻ nhớ", image: "https://picsum.photos/100?random=43" },
  { id: "cable", name: "Cáp sạc", image: "https://picsum.photos/100?random=44" },
  { id: "adapter", name: "Adapter", image: "https://picsum.photos/100?random=45" },
  { id: "tv", name: "TV", image: "https://picsum.photos/100?random=46" },
  { id: "console", name: "Máy chơi game", image: "https://picsum.photos/100?random=47" },
  { id: "gamepad", name: "Tay cầm", image: "https://picsum.photos/100?random=48" },
  { id: "camera-web", name: "Webcam", image: "https://picsum.photos/100?random=49" },
  { id: "camera-dslr", name: "Máy ảnh DSLR", image: "https://picsum.photos/100?random=50" },

  { id: "smart-home", name: "Nhà thông minh", image: "https://picsum.photos/100?random=51" },
  { id: "drone", name: "Flycam / Drone", image: "https://picsum.photos/100?random=52" },
  { id: "lighting", name: "Đèn thông minh", image: "https://picsum.photos/100?random=53" },
  { id: "fan", name: "Quạt", image: "https://picsum.photos/100?random=54" },
  { id: "ac", name: "Điều hòa", image: "https://picsum.photos/100?random=55" },
  { id: "fridge", name: "Tủ lạnh", image: "https://picsum.photos/100?random=56" },
  { id: "washer", name: "Máy giặt", image: "https://picsum.photos/100?random=57" },
  { id: "vacuum", name: "Robot hút bụi", image: "https://picsum.photos/100?random=58" },
  { id: "oven", name: "Lò vi sóng", image: "https://picsum.photos/100?random=59" },
  { id: "coffee", name: "Máy pha cà phê", image: "https://picsum.photos/100?random=60" },
];

export default function CategoryFilter() {
  const [selected, setSelected] = useState<string | null>(null); // 👉 Mặc định không chọn gì
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts().then((data) => {
      const mapped = data.map((item: any) => ({
        id: item.MaSanPham,
        name: item.TenSanPham,
        price: parseFloat(item.Gia),
        image: {
          uri: `${API_BASE}/${item.HinhAnh.replace(/^\/+/, "")}`,
        },
        category:
          item.MaLoaiHang === 1 ? "pc" :
          item.MaLoaiHang === 2 ? "laptop" :
          item.MaLoaiHang === 3 ? "mouse" :
          item.MaLoaiHang === 4 ? "keyboard" :
          item.MaLoaiHang === 5 ? "headphone" :
          "khac",
      }));
      setProducts(mapped);
    });
  }, []);

  const filteredProducts = products.filter((p) => p.category === selected);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryItem}
            onPress={() => setSelected(cat.id)} // 👉 Khi bấm mới hiển thị
          >
            <Image
              source={{ uri: cat.image }}
              style={[
                styles.categoryImage,
                selected === cat.id && styles.categoryImageSelected,
              ]}
            />
            <Text
              style={[
                styles.categoryText,
                selected === cat.id && styles.categoryTextSelected,
              ]}
              numberOfLines={1}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 👉 Chỉ hiển thị sản phẩm nếu đã chọn danh mục */}
      {selected && (
        <ProductSlider
          title={`Sản phẩm: ${categories.find(c => c.id === selected)?.name ?? ""}`}
          products={filteredProducts}
        />
      )}
    </ScrollView>
  );
}



const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  categoryItem: {
    alignItems: "center",
    width: 80,
    margin: 10,
  },
  categoryImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#ccc",
    marginBottom: 6,
  },
  categoryImageSelected: {
    borderColor: "#2196F3",
  },
  categoryText: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
  },
  categoryTextSelected: {
    color: "#2196F3",
    fontWeight: "bold",
  },
});
