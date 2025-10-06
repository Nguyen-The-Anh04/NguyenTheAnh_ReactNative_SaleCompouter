import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { API_BASE_URL } from "../../utils/config";

export default function AddProductScreen() {
  const router = useRouter();

  const [tenSanPham, setTenSanPham] = useState("");
  const [maLoaiHang, setMaLoaiHang] = useState(""); // Picker
  const [soLuong, setSoLuong] = useState("");
  const [moTa, setMoTa] = useState("");
  const [trangThai, setTrangThai] = useState("1"); // 1 = Còn hàng
  const [gia, setGia] = useState("");
  const [hinhAnh, setHinhAnh] = useState<any>(null);

  const pickImage = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = () => {
        if (input.files && input.files[0]) {
          setHinhAnh(input.files[0]);
        }
      };
      input.click();
    } else {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled) {
        setHinhAnh(result.assets[0].uri);
      }
    }
  };

  const handleCreate = async () => {
    if (!tenSanPham || !maLoaiHang || !soLuong || !gia) {
      Alert.alert("⚠️ Lỗi", "Vui lòng điền đầy đủ các trường bắt buộc.");
      return;
    }

    const formData = new FormData();
    formData.append("TenSanPham", tenSanPham);
    formData.append("MaLoaiHang", maLoaiHang.toString());
    formData.append("SoLuong", soLuong.toString());
    formData.append("MoTa", moTa || "");
    formData.append("TrangThai", trangThai.toString());
    formData.append("Gia", gia.toString());

  if (hinhAnh) {
  if (Platform.OS === "web" && hinhAnh instanceof File) {
    formData.append("HinhAnh", hinhAnh); // gửi trực tiếp File object
  } else if (typeof hinhAnh === "string") {
    const uri = hinhAnh;
    const filename = uri.split("/").pop();
    const ext = filename?.split(".").pop();
    const type = `image/${ext}`;

    formData.append("HinhAnh", {
      uri,
      name: filename,
      type,
    } as any);
  }
}


    try {
      const res = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Không thể thêm sản phẩm");

      const data = await res.json();
      console.log("✅ Thêm thành công:", data);
      Alert.alert("✅ Thành công", "Sản phẩm đã được thêm.");
      router.back(); // hoặc router.push nếu bạn muốn quay về trang danh sách
    } catch (err) {
      console.error("❌ Lỗi:", err);
      Alert.alert("❌ Lỗi", "Không thể thêm sản phẩm.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>➕ Thêm sản phẩm mới</Text>

      {/* Hình ảnh */}
      <Text style={styles.label}>Hình ảnh</Text>
      {hinhAnh ? (
        <Image
          source={{
            uri:
              Platform.OS === "web" && hinhAnh instanceof File
                ? URL.createObjectURL(hinhAnh)
                : hinhAnh,
          }}
          style={styles.image}
        />
      ) : (
        <View style={styles.image}>
          <Text>Chưa chọn ảnh</Text>
        </View>
      )}
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Chọn ảnh</Text>
      </TouchableOpacity>

      {/* Tên sản phẩm */}
      <Text style={styles.label}>Tên sản phẩm *</Text>
      <TextInput style={styles.input} value={tenSanPham} onChangeText={setTenSanPham} />

      {/* Giá */}
      <Text style={styles.label}>Giá *</Text>
      <TextInput
        style={styles.input}
        value={gia}
        onChangeText={setGia}
        keyboardType="numeric"
      />

      {/* Loại sản phẩm */}
      <Text style={styles.label}>Loại hàng *</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={maLoaiHang} onValueChange={setMaLoaiHang}>
          <Picker.Item label="-- Chọn loại hàng --" value="" />
          <Picker.Item label="Laptop" value="1" />
          <Picker.Item label="PC" value="2" />
          <Picker.Item label="Màn hình" value="3" />
          {/* Cập nhật thêm loại nếu có */}
        </Picker>
      </View>

      {/* Số lượng */}
      <Text style={styles.label}>Số lượng *</Text>
      <TextInput
        style={styles.input}
        value={soLuong}
        onChangeText={setSoLuong}
        keyboardType="numeric"
      />

      {/* Mô tả */}
      <Text style={styles.label}>Mô tả</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        value={moTa}
        onChangeText={setMoTa}
        multiline
      />

      {/* Trạng thái */}
      <Text style={styles.label}>Trạng thái</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={trangThai} onValueChange={setTrangThai}>
          <Picker.Item label="Còn hàng" value="1" />
          <Picker.Item label="Hết hàng" value="0" />
        </Picker>
      </View>

      {/* Nút lưu */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleCreate}>
        <Text style={styles.saveText}>Lưu sản phẩm</Text>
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
  image: {
    width: 150,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
  },
  button: {
    backgroundColor: "#4ea9ff",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    overflow: "hidden",
    backgroundColor: "#f9f9f9",
  },
  saveBtn: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
