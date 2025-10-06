import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Alert, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number | string;
  HinhAnh: string;
  HinhAnhPhu?: string[];
};

export default function ProductsScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // ================== Helper chuyển path relative sang URL đầy đủ ==================
  const getFullImageUrl = (path: string) => {
    if (!path) return "";
    return path.startsWith("http") ? path : `http://localhost:3000/${path}`;
  };

  // ================== Lấy dữ liệu từ API ==================
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/products");
      if (!response.ok) throw new Error("Lỗi khi lấy sản phẩm từ server");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("❌ Lỗi khi lấy sản phẩm:", error);
      Alert.alert("Lỗi", "Không thể lấy danh sách sản phẩm từ server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================== Xoá sản phẩm (Frontend) ==================
  const handleDelete = async (id: number) => {
  const confirm = Platform.OS === "web"
    ? window.confirm("Bạn có chắc chắn muốn xoá sản phẩm này không?")
    : await new Promise<boolean>((resolve) =>
        Alert.alert(
          "Xác nhận xoá",
          "Bạn có chắc chắn muốn xoá sản phẩm này không?",
          [
            { text: "Huỷ", style: "cancel", onPress: () => resolve(false) },
            { text: "Xoá", style: "destructive", onPress: () => resolve(true) },
          ]
        )
      );

  if (!confirm) return;

  try {
    const res = await fetch(`http://localhost:3000/api/products/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Không thể xoá sản phẩm");
    setProducts((prev) => prev.filter((item) => item.MaSanPham !== id));
    alert("✅ Đã xoá sản phẩm!");
  } catch (error) {
    console.error("❌ Lỗi xoá sản phẩm:", error);
    alert("❌ Xảy ra lỗi khi xoá sản phẩm");
  }
};


  // ================== Render từng item ==================
  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.item}>
      <Image
        source={{
          uri: item.HinhAnhPhu && item.HinhAnhPhu.length > 0
            ? getFullImageUrl(item.HinhAnhPhu[0])
            : getFullImageUrl(item.HinhAnh)
        }}
        style={styles.image}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.TenSanPham}</Text>
        <Text style={styles.price}>{Number(item.Gia).toLocaleString()}₫</Text>
      </View>

      <TouchableOpacity onPress={() => router.push(`./edit-product/${item.MaSanPham}`)}>
        <Feather name="edit" size={20} color="#000" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handleDelete(item.MaSanPham)} style={{ marginLeft: 10 }}>
        <Feather name="trash-2" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý sản phẩm</Text>
      {loading ? (
        <Text>Đang tải sản phẩm...</Text>
      ) : (
        <FlatList
          data={products}
          renderItem={renderItem}
          keyExtractor={(item) => item.MaSanPham.toString()}
        />
      )}

      <TouchableOpacity style={styles.addBtn} onPress={() => router.push("/admin/add-product")}>
        <Text style={styles.addText}>+ Thêm sản phẩm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  image: { width: 50, height: 50, borderRadius: 6, marginRight: 10 },
  name: { fontSize: 16, fontWeight: "500" },
  price: { fontSize: 14, color: "#2196F3" },
  addBtn: {
    backgroundColor: "#4ea9ffff",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  addText: { color: "#fff", fontWeight: "bold" },
});
