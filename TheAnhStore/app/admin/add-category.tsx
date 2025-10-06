import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

const SERVER_URL = "http://<YOUR_SERVER_IP>:3000";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const router = useRouter();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleSave = async () => {
    if (!name) { Alert.alert("❌ Nhập tên danh mục"); return; }

    const formData = new FormData();
    formData.append("MaLoaiHang", Date.now().toString());
    formData.append("TenLoaiHang", name);

    if (image) {
      const filename = image.split("/").pop();
      const match = /\.(\w+)$/.exec(filename!);
      const type = match ? `image/${match[1]}` : "image";
      formData.append("image", { uri: image, name: filename, type } as any);
    }

    try {
      const res = await fetch(`${SERVER_URL}/api/categories`, {
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        body: formData,
      });
      const data = await res.json();
      Alert.alert("✅ Thêm thành công");
      router.back();
    } catch (err) {
      console.error(err);
      Alert.alert("❌ Lỗi thêm danh mục");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thêm danh mục</Text>
      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {image ? <Image source={{ uri: image }} style={styles.image} /> : <Text style={{ color: "#999" }}>Chọn ảnh</Text>}
      </TouchableOpacity>
      <TextInput style={styles.input} placeholder="Tên danh mục" value={name} onChangeText={setName} />
      <TouchableOpacity style={styles.button} onPress={handleSave}><Text style={styles.buttonText}>Tiếp tục</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  imagePicker: { alignSelf: "center", width: 100, height: 100, borderRadius: 50, borderWidth: 1, borderColor: "#ccc", alignItems: "center", justifyContent: "center", marginBottom: 20, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 20 },
  button: { backgroundColor: "#55aaffff", padding: 15, borderRadius: 8 },
  buttonText: { textAlign: "center", color: "#fff", fontWeight: "bold" },
});
