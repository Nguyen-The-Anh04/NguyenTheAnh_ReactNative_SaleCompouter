import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";

// 🔹 Lấy host tự động
const debuggerHost = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost;
const localhost =
  Platform.OS === "web"
    ? "localhost"
    : debuggerHost?.split(":")[0] || "localhost";

const API_URL = `http://${localhost}:3000`;

type Category = {
  MaLoaiHang: string;
  TenLoaiHang: string;
  HinhAnh?: string | null;
};

export default function CategoriesScreen() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/api/categories`);
      const data: Category[] = await res.json();

      // 🔹 Gắn full URL cho ảnh
      const dataWithImage = data.map((cat) => ({
        ...cat,
        HinhAnh: cat.HinhAnh ? `${API_URL}${cat.HinhAnh}` : null,
      }));

      // 🔹 Lọc duy nhất theo TenLoaiHang
      const uniqueCategoriesMap = new Map<string, Category>();
      dataWithImage.forEach((cat) => {
        if (!uniqueCategoriesMap.has(cat.TenLoaiHang)) {
          uniqueCategoriesMap.set(cat.TenLoaiHang, cat);
        }
      });

      setCategories(Array.from(uniqueCategoriesMap.values()));
    } catch (err) {
      console.error(err);
      Alert.alert("❌ Lỗi tải danh mục");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = (id: string) => {
    Alert.alert("Xóa danh mục", "Bạn có chắc muốn xóa?", [
      { text: "Hủy" },
      {
        text: "Xóa",
        onPress: async () => {
          try {
            const res = await fetch(`${API_URL}/api/categories/${id}`, { method: "DELETE" });
            const data = await res.json();
            Alert.alert(data.message);
            fetchCategories();
          } catch (err) {
            console.error(err);
            Alert.alert("❌ Lỗi xóa danh mục");
          }
        },
      },
    ]);
  };

  const handleEdit = (id: string) => router.push(`./edit-category/${id}`);
  const handleAdd = () => router.push("./add-category");

  const renderItem = ({ item }: { item: Category }) => (
    <View style={styles.item}>
      {item.HinhAnh ? (
        <Image source={{ uri: item.HinhAnh }} style={styles.image} />
      ) : (
        <View style={[styles.image, { backgroundColor: "#ccc" }]} />
      )}
      <Text style={styles.name}>{item.TenLoaiHang}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleEdit(item.MaLoaiHang)}>
          <Ionicons name="create-outline" size={22} color="#2196F3" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.MaLoaiHang)}>
          <Ionicons name="trash-outline" size={22} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading)
    return <ActivityIndicator size="large" color="#2196F3" style={{ flex: 1, justifyContent: "center" }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Quản lý danh mục</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.MaLoaiHang}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
      <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
        <Ionicons name="add" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  item: { flexDirection: "row", alignItems: "center", padding: 12, borderBottomWidth: 1, borderColor: "#eee" },
  image: { width: 50, height: 50, marginRight: 12, borderRadius: 6 },
  name: { flex: 1, fontSize: 16 },
  actions: { flexDirection: "row", gap: 12 },
  addBtn: { position: "absolute", bottom: 20, right: 20, backgroundColor: "#2196F3", padding: 16, borderRadius: 50, elevation: 4 },
});
