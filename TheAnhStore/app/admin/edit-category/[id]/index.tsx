import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { API_ORDER_URL } from "../../../../utils/config";

export default function EditCategory() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null); // URI hiển thị
  const [oldImage, setOldImage] = useState<string | null>(null); // Lưu đường dẫn server
  const [loading, setLoading] = useState(true);

  // 🔹 Lấy dữ liệu category theo id
  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const res = await fetch(`${API_ORDER_URL}/api/categories/${id}`);
      if (!res.ok) throw new Error("Lỗi tải category");
      const data = await res.json();
      setName(data.TenLoaiHang);
      if (data.Image) {
        setImage(`${API_ORDER_URL}${data.Image}`);
        setOldImage(data.Image);
      }
    } catch (err) {
      console.error(err);
      Alert.alert("❌ Lỗi tải danh mục");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Chọn ảnh mới
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  // 🔹 Xử lý back an toàn
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("./categories"); // fallback quay về danh sách
    }
  };

  // 🔹 Lưu category
  const handleSave = async () => {
    if (!name) {
      Alert.alert("❌ Nhập tên danh mục");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("TenLoaiHang", name);

      // append file nếu chọn ảnh mới
      if (image && !image.startsWith(API_ORDER_URL)) {
        const filename = image.split("/").pop();
        const match = /\.(\w+)$/.exec(filename!);
        const type = match ? `image/${match[1]}` : "image";
        formData.append("image", { uri: image, name: filename, type } as any);
      }

      const res = await fetch(`${API_ORDER_URL}/api/categories/${id}`, {
        method: "PUT",
        body: formData, // ✅ không set headers Content-Type
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Server ERROR:", text);
        throw new Error("Lỗi server, xem console");
      }

      const data = await res.json();
      Alert.alert(data.message || "✅ Cập nhật thành công");
      handleBack();

    } catch (err: any) {
      console.error(err);
      Alert.alert("❌ Lỗi cập nhật", err.message);
    }
  };

  if (loading)
    return (
      <ActivityIndicator
        size="large"
        color="#2196F3"
        style={{ flex: 1, justifyContent: "center" }}
      />
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chỉnh sửa danh mục</Text>

      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={{ color: "#999" }}>Chọn ảnh</Text>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Tên danh mục"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Lưu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  imagePicker: {
    alignSelf: "center",
    width: 120,
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 20 },
  button: { backgroundColor: "#55aaff", padding: 15, borderRadius: 8 },
  buttonText: { textAlign: "center", color: "#fff", fontWeight: "bold" },
});
