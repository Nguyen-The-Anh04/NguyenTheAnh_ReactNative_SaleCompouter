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
import { API_BASE_URL } from "../../utils/config";

type Review = {
  DanhGiaID: number;
  UserID: number;
  SanPhamID: number;
  NoiDung: string;
  SoSao: number;
  PhanHoi?: {
    PhanHoiID: number;
    NoiDung: string;
  };
};

export default function ReviewList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyDraft, setReplyDraft] = useState<Record<number, string>>({});

  // 🔹 Lấy tất cả đánh giá
  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/danhgia`);
      if (!res.ok) throw new Error("❌ Lỗi khi lấy đánh giá");
      const data: Review[] = await res.json();

      // 🔹 Lấy phản hồi từng đánh giá
      const reviewsWithReply = await Promise.all(
        data.map(async (r) => {
          const resp = await fetch(`${API_BASE_URL}/api/phanhoi/${r.DanhGiaID}`);
          if (!resp.ok) return { ...r, PhanHoi: undefined };
          const phanHoiData = await resp.json();
          return {
            ...r,
            PhanHoi: phanHoiData.length > 0 ? phanHoiData[0] : undefined,
          };
        })
      );

      setReviews(reviewsWithReply);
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

  // 🔹 Hàm tạo phản hồi mới
  const handleCreateReply = async (danhGiaId: number, content: string) => {
    if (!content || content.trim() === "") {
      Alert.alert("❌ Vui lòng nhập nội dung phản hồi");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/phanhoi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ DanhGiaID: danhGiaId, AdminID: 1, NoiDung: content }),
      });
      if (!res.ok) throw new Error("❌ Lỗi khi tạo phản hồi");
      Alert.alert("✅ Thành công", "Đã tạo phản hồi");
      setReplyDraft((prev) => ({ ...prev, [danhGiaId]: "" }));
      fetchReviews();
    } catch (err) {
      console.error("🔥 createReply error:", err);
      Alert.alert("Lỗi", "Không thể tạo phản hồi");
    }
  };

  // 🔹 Hàm cập nhật phản hồi
  const handleUpdateReply = async (phanHoiId: number, content: string) => {
    if (!content || content.trim() === "") {
      Alert.alert("❌ Vui lòng nhập nội dung phản hồi");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/phanhoi/${phanHoiId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ NoiDung: content }),
      });
      if (!res.ok) throw new Error("❌ Lỗi khi cập nhật phản hồi");
      Alert.alert("✅ Thành công", "Đã cập nhật phản hồi");
      setReplyDraft((prev) => ({ ...prev, [phanHoiId]: "" }));
      fetchReviews();
    } catch (err) {
      console.error("🔥 updateReply error:", err);
      Alert.alert("Lỗi", "Không thể cập nhật phản hồi");
    }
  };

  if (loading) return <ActivityIndicator size="large" color="blue" />;

  const renderItem = ({ item }: { item: Review }) => {
    const phanHoiId = item.PhanHoi?.PhanHoiID;

    return (
      <View style={styles.reviewCard}>
        <Text style={styles.star}>⭐ {item.SoSao}</Text>
        <Text style={styles.content}>{item.NoiDung}</Text>
        <Text style={styles.user}>👤 User ID: {item.UserID}</Text>
        <Text style={styles.product}>📦 Product ID: {item.SanPhamID}</Text>

        {item.PhanHoi ? (
          <View style={styles.replyBox}>
            <Text style={styles.replyLabel}>👨💻 Admin phản hồi:</Text>
            <Text style={styles.replyText}>{item.PhanHoi.NoiDung}</Text>

            <TextInput
              style={styles.input}
              value={replyDraft[phanHoiId!] || item.PhanHoi.NoiDung}
              onChangeText={(text) =>
                setReplyDraft((prev) => ({ ...prev, [phanHoiId!]: text }))
              }
            />
            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                handleUpdateReply(phanHoiId!, replyDraft[phanHoiId!] || item.PhanHoi!.NoiDung)
              }
            >
              <Text style={styles.buttonText}>Cập nhật phản hồi</Text>
            </TouchableOpacity>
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
              onPress={() =>
                handleCreateReply(item.DanhGiaID, replyDraft[item.DanhGiaID] || "")
              }
            >
              <Text style={styles.buttonText}>Gửi phản hồi</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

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
