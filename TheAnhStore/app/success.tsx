import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SuccessScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Thanh toán thành công!</Text>
      <Text style={styles.message}>
        Cảm ơn bạn đã đặt hàng. Đơn hàng của bạn đang được xử lý.
      </Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/")}
      >
        <Text style={styles.btnText}>Về trang chủ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#2196F3" },
  message: { fontSize: 16, textAlign: "center", marginBottom: 20, color: "#555" },
  btn: { backgroundColor: "#2196F3", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
