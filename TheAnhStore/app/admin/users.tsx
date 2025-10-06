import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Platform,
} from "react-native";

// Kiểu dữ liệu User
type User = {
  id: number;
  username: string;
  email: string;
  role: number; // 1 = admin, 2 = user
  name: string;
};

// Chọn URL đúng môi trường
const API_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:3000/api/taikhoan"
    : "http://localhost:3000/api/taikhoan";

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data từ API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Không thể lấy danh sách người dùng");
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || "Đã có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Xoá người dùng
  const handleDelete = (id: number) => {
    Alert.alert("Xác nhận xoá", "Bạn có chắc muốn xoá người dùng này?", [
      { text: "Huỷ", style: "cancel" },
      {
        text: "Xoá",
        style: "destructive",
        onPress: async () => {
          try {
            const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Xoá thất bại");
            setUsers((prev) => prev.filter((u) => u.id !== id));
          } catch (err: any) {
            Alert.alert("Lỗi", err.message || "Xoá thất bại");
          }
        },
      },
    ]);
  };

  // Render 1 user
  const renderUser = ({ item }: { item: User }) => (
    <View style={styles.userBox}>
      <View style={styles.rowBetween}>
        <Text style={styles.name}>{item.name}</Text>
        <Text
          style={[
            styles.role,
            { backgroundColor: item.role === 1 ? "#FF9800" : "#2196F3" },
          ]}
        >
          {item.role === 1 ? "ADMIN" : "USER"}
        </Text>
      </View>
      <Text style={styles.info}>📧 {item.email}</Text>
      <Text style={styles.info}>👤 {item.username}</Text>

      <View style={styles.actions}>
        <TouchableOpacity>
          <Text style={styles.action}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Text style={styles.action}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Quản lý người dùng</Text>
      {loading && <Text>Đang tải dữ liệu...</Text>}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  userBox: {
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  name: { fontSize: 18, fontWeight: "600", color: "#333" },
  info: { marginTop: 4, color: "#555", fontSize: 14 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  role: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    overflow: "hidden",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  action: {
    fontSize: 20,
    marginLeft: 12,
  },
});
