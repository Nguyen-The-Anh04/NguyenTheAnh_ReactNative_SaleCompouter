import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { API_BASE_URL } from "../../../utils/config";

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number | string;
  HinhAnh: string;
};

export default function EditProductScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Lấy ID từ URL
  const [product, setProduct] = useState<Product | null>(null);
  const [tenSanPham, setTenSanPham] = useState("");
  const [gia, setGia] = useState("");
  const [hinhAnh, setHinhAnh] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 👉 Chuyển path tương đối ảnh sang URL đầy đủ
  const getFullImageUrl = (path: string) =>
    path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  // ✅ Lấy thông tin sản phẩm từ API
  const fetchProduct = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
      if (!res.ok) throw new Error("Không lấy được sản phẩm");
      const data = await res.json();

      setProduct(data);
      setTenSanPham(data.TenSanPham);
      setGia(String(data.Gia));
      setHinhAnh(data.HinhAnh); // giữ lại đường dẫn ảnh
    } catch (err) {
      console.error(err);
      Alert.alert("Lỗi", "Không thể lấy thông tin sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // ✅ Chọn ảnh mới
  const pickImage = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = () => {
        if (input.files && input.files[0]) {
          setHinhAnh(input.files[0]); // Web: File
        }
      };
      input.click();
    } else {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled) {
        setHinhAnh(result.assets[0].uri); // Mobile: URI
      }
    }
  };

  // ✅ Gửi form cập nhật
  const handleSave = async () => {
    if (!tenSanPham || !gia) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("TenSanPham", tenSanPham);
      formData.append("Gia", gia);

      if (hinhAnh) {
        if (Platform.OS === "web" && hinhAnh instanceof File) {
          formData.append("HinhAnh", hinhAnh);
        } else if (Platform.OS !== "web" && typeof hinhAnh === "string") {
          const filename = hinhAnh.split("/").pop();
          const match = /\.(\w+)$/.exec(filename ?? "");
          const type = match ? `image/${match[1]}` : "image";

          formData.append("HinhAnh", {
            uri: hinhAnh,
            name: filename,
            type,
          } as any);
        }
      }

      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "PUT",
        body: formData,
        // ❌ KHÔNG set header Content-Type → để fetch tự xử lý multipart/form-data
      });

      if (!res.ok) throw new Error("Không thể cập nhật sản phẩm");

      Alert.alert("✅ Thành công", "Sản phẩm đã được cập nhật");
      router.back();
    } catch (err) {
      console.error(err);
      Alert.alert("❌ Lỗi", "Cập nhật sản phẩm thất bại");
    }
  };

  if (loading) return <Text style={{ padding: 16 }}>Đang tải...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Sửa sản phẩm</Text>

      <Text style={styles.label}>Hình ảnh chính</Text>
      {hinhAnh ? (
        <Image
          source={{
            uri:
              Platform.OS === "web" && hinhAnh instanceof File
                ? URL.createObjectURL(hinhAnh)
                : getFullImageUrl(hinhAnh),
          }}
          style={styles.image}
        />
      ) : (
        <View style={[styles.image, { justifyContent: "center", alignItems: "center" }]}>
          <Text>Chưa có ảnh</Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Chọn ảnh mới</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Tên sản phẩm</Text>
      <TextInput style={styles.input} value={tenSanPham} onChangeText={setTenSanPham} />

      <Text style={styles.label}>Giá sản phẩm</Text>
      <TextInput
        style={styles.input}
        value={gia}
        onChangeText={setGia}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>💾 Lưu thay đổi</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 6, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  image: { width: 150, height: 150, borderRadius: 8, marginBottom: 10 },
  button: {
    backgroundColor: "#4ea9ff",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  saveBtn: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
