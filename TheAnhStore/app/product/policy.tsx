import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PolicyScreen() {
  const policies = [
    {
      id: 1,
      title: "Chính sách đổi trả",
      description:
        "Khách hàng có thể đổi trả sản phẩm trong vòng 7 ngày kể từ ngày nhận hàng, với điều kiện sản phẩm còn nguyên tem, nhãn và hóa đơn.",
    },
    {
      id: 2,
      title: "Chính sách bảo hành",
      description:
        "Sản phẩm được bảo hành 12 tháng kể từ ngày mua. Vui lòng giữ hóa đơn và tem bảo hành.",
    },
    {
      id: 3,
      title: "Chính sách vận chuyển",
      description:
        "Miễn phí vận chuyển cho đơn hàng trên 2.000.000₫. Thời gian giao hàng từ 2-5 ngày làm việc tùy khu vực.",
    },
    {
      id: 4,
      title: "Chính sách thanh toán",
      description:
        "Hỗ trợ thanh toán qua COD, thẻ ngân hàng, ví điện tử hoặc chuyển khoản trực tuyến.",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Chính sách & Điều khoản</Text>

      {policies.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="document-text-outline" size={24} color="#2196F3" />
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
          <Text style={styles.cardDescription}>{item.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#222",
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
    color: "#333",
  },
  cardDescription: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
});
