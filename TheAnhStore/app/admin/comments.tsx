import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { API_ORDER_URL } from "../../utils/config";

// Kiểu dữ liệu Review
type Review = {
  DanhGiaID: number;
  UserID: number;
  SanPhamID: number;
  NoiDung: string;
  SoSao: number;
  Reply?: string; // ✅ phản hồi từ admin
};

export default function ReviewList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyDraft, setReplyDraft] = useState<Record<number, string>>({});

  // API: lấy danh sách đánh giá
  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_ORDER_URL}/api/danhgia`);
      if (!res.ok) throw new Error("❌ Lỗi khi lấy đánh giá");
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error("🔥 fetchReviews error:", err);
      Alert.alert("Lỗi", "Không thể tải đánh giá");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // API: gửi phản hồi admin
  const handleReply = async (id: number) => {
    try {
      const res = await fetch(`${API_ORDER_URL}/api/phanhoi/reply/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: replyDraft[id] }),
      });

      if (!res.ok) throw new Error("❌ Lỗi khi gửi phản hồi");

      Alert.alert("✅ Thành công", "Đã phản hồi đánh giá");
      setReplyDraft((prev) => ({ ...prev, [id]: "" }));
      fetchReviews(); // load lại danh sách sau khi phản hồi
    } catch (err) {
      console.error("🔥 reply error:", err);
      Alert.alert("Lỗi", "Không gửi được phản hồi");
    }
  };

  if (loading) return <ActivityIndicator size="large" color="blue" />;

  // Render từng review
  const renderItem = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <Text style={styles.star}>⭐ {item.SoSao}</Text>
      <Text style={styles.content}>{item.NoiDung}</Text>
      <Text style={styles.user}>👤 User ID: {item.UserID}</Text>
      <Text style={styles.product}>📦 Product ID: {item.SanPhamID}</Text>

      {item.Reply ? (
        <View style={styles.replyBox}>
          <Text style={styles.replyLabel}>👨💻 Admin phản hồi:</Text>
          <Text style={styles.replyText}>{item.Reply}</Text>
        </View>
      ) : (
        <View style={{ marginTop: 8 }}>
          <TextInput
            style={styles.input}
            placeholder="Nhập phản hồi..."
            value={replyDraft[item.DanhGiaID] || ""}
            onChangeText={(text) =>
              setReplyDraft((prev) => ({ ...prev, [item.DanhGiaID]: text }))
            }
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleReply(item.DanhGiaID)}
          >
            <Text style={styles.buttonText}>Gửi phản hồi</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.DanhGiaID.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  reviewCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  star: { fontSize: 16, fontWeight: "bold", color: "#f39c12" },
  content: { fontSize: 15, marginVertical: 4 },
  user: { fontSize: 13, color: "gray" },
  product: { fontSize: 13, color: "#0984e3", marginBottom: 5 },
  replyBox: {
    marginTop: 8,
    padding: 8,
    backgroundColor: "#f1f2f6",
    borderRadius: 6,
  },
  replyLabel: { fontSize: 13, fontWeight: "bold", color: "#0984e3" },
  replyText: { fontSize: 14, color: "#2d3436" },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 5,
    padding: 8,
    marginBottom: 6,
  },
  button: {
    backgroundColor: "#28a745",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
