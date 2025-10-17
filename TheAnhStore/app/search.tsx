// app/search.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Easing,
  FlatList,
  Image,
  StyleSheet,
} from "react-native";
import * as Speech from "expo-speech";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Platform } from 'react-native';

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number;
  HinhAnh: string;
};

export default function SearchScreen() {
  const router = useRouter();
  const { keyword: initialKeyword } = useLocalSearchParams<{ keyword: string }>();
  const [searchText, setSearchText] = useState(initialKeyword || "");
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animation] = useState(new Animated.Value(1));
  const [sortType, setSortType] = useState<"default" | "asc" | "desc">("default");

  // Animation khi nói
  useEffect(() => {
    if (isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(animation, { toValue: 1.3, duration: 400, easing: Easing.linear, useNativeDriver: true }),
          Animated.timing(animation, { toValue: 1, duration: 400, easing: Easing.linear, useNativeDriver: true }),
        ])
      ).start();
    } else {
      animation.setValue(1);
    }
  }, [isListening]);

  // 🔍 Hàm fetch sản phẩm
  const fetchProducts = async (keyword: string) => {
    if (!keyword) return;
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/api/products/search?q=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
    } catch (error) {
      console.error(error);
      setProducts([]);
      setFiltered([]);
    } finally {
      setIsLoading(false);
    }
  };

  // ⚡ Lắng nghe keyword thay đổi
  useEffect(() => {
    fetchProducts(searchText);
  }, [searchText]);

  // 🔄 Khi đổi kiểu sắp xếp
  useEffect(() => {
    if (sortType === "asc") {
      setFiltered([...products].sort((a, b) => a.Gia - b.Gia));
    } else if (sortType === "desc") {
      setFiltered([...products].sort((a, b) => b.Gia - a.Gia));
    } else {
      setFiltered(products);
    }
  }, [sortType, products]);

  // 🔊 Bắt đầu voice recognition
  const startListening = async () => {
    setIsListening(true);
    setSearchText("Đang lắng nghe...");
    setIsLoading(true);

    try {
      if ("webkitSpeechRecognition" in window) {
        const recognition = new (window as any).webkitSpeechRecognition();
        recognition.lang = "vi-VN";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const result = event.results[0][0].transcript;
          setSearchText(result);
          handleVoiceCommand(result);
          setIsListening(false);
          setIsLoading(false);
        };

        recognition.onerror = (err: any) => {
          console.error(err);
          setIsListening(false);
          setIsLoading(false);
        };

        recognition.start();
      } else {
        setSearchText("Thiết bị không hỗ trợ nhận diện giọng nói.");
        setIsListening(false);
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      setIsListening(false);
      setIsLoading(false);
    }
  };

  // 🔍 Xử lý lệnh giọng nói
  // const handleVoiceCommand = (text: string) => {
  //   const lower = text.toLowerCase();

  //   if (lower.includes("laptop")) {
  //     Speech.speak("Đang tìm kiếm sản phẩm laptop...", { language: "vi" });
  //     setSearchText("laptop");
  //     fetchProducts("laptop");
  //   } else if (lower.includes("chi tiết") || lower.includes("xem sản phẩm")) {
  //     Speech.speak("Mở trang chi tiết sản phẩm...", { language: "vi" });
  //     if (products.length > 0) router.push(`/product/${products[0].MaSanPham}`);
  //   } else {
  //     Speech.speak(`Tôi không hiểu yêu cầu: ${text}`, { language: "vi" });
  //   }
  // };
const handleVoiceCommand = (text: string) => {
  const lower = text.toLowerCase();

  // Nếu người dùng nói "laptop"
  if (lower.includes("laptop")) {
Speech.speak("Mình đang tìm cho bạn, vui lòng đợi chút...", {
  language: Platform.OS === 'web' ? 'en-US' : 'vi-VN'
});
    setSearchText("laptop");
    fetchProducts("laptop");
  } else if (lower.includes("chi tiết") || lower.includes("xem sản phẩm")) {
    Speech.speak("Mở trang chi tiết sản phẩm...", { language: "vi-VN" });
    if (products.length > 0) router.push(`/product/${products[0].MaSanPham}`);
  } else {
    Speech.speak(`Mình không hiểu yêu cầu: ${text}`, { language: "vi-VN" });
  }
};

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/product/${item.MaSanPham}`)}>
      <Image source={{ uri: `http://localhost:3000/${item.HinhAnh}` }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.TenSanPham}</Text>
        <Text style={styles.price}>{item.Gia.toLocaleString()}₫</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔍 Kết quả tìm kiếm cho: “{searchText}”</Text>

      {/* 🔽 Bộ lọc sắp xếp */}
      <View style={styles.filterRow}>
        <TouchableOpacity style={[styles.filterBtn, sortType === "default" && styles.filterBtnActive]} onPress={() => setSortType("default")}>
          <Text style={[styles.filterText, sortType === "default" && styles.filterTextActive]}>Mặc định</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterBtn, sortType === "asc" && styles.filterBtnActive]} onPress={() => setSortType("asc")}>
          <Text style={[styles.filterText, sortType === "asc" && styles.filterTextActive]}>Giá ↑</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterBtn, sortType === "desc" && styles.filterBtnActive]} onPress={() => setSortType("desc")}>
          <Text style={[styles.filterText, sortType === "desc" && styles.filterTextActive]}>Giá ↓</Text>
        </TouchableOpacity>
      </View>

      {/* 🔊 Icon micro */}
      <TouchableOpacity onPress={startListening} disabled={isListening} style={{ alignSelf: "center", marginBottom: 10 }}>
        <Animated.View style={{ backgroundColor: isListening ? "#ff4d4d" : "#007bff", padding: 20, borderRadius: 50, transform: [{ scale: animation }] }}>
          {isLoading ? <ActivityIndicator color="#fff" /> : <Ionicons name="mic" size={32} color="#fff" />}
        </Animated.View>
      </TouchableOpacity>
      <Text style={{ marginBottom: 12, textAlign: "center", color: "#333" }}>
        {isListening ? "🎙️ Đang nghe..." : "Nhấn micro để nói"}
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.MaSanPham.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  filterRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 12 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, backgroundColor: "#f0f0f0" },
  filterBtnActive: { backgroundColor: "#2196F3" },
  filterText: { color: "#333", fontSize: 14, fontWeight: "500" },
  filterTextActive: { color: "#fff" },
  card: { flexDirection: "row", marginBottom: 12, borderRadius: 8, backgroundColor: "#fafafa", overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  image: { width: 100, height: 100 },
  info: { flex: 1, padding: 8, justifyContent: "center" },
  name: { fontSize: 16, fontWeight: "bold", color: "#333" },
  price: { marginTop: 6, fontSize: 14, color: "#E53935", fontWeight: "600" },
});
