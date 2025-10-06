import React, { useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
  Linking,
} from "react-native";
import { useCart } from "../../context/CartContext";
import { useRouter } from "expo-router";
import { API_BASE_URL, API_ORDER_URL } from "../../utils/config";

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const applyCoupon = () => {
    if (coupon === "SALE10") return total * 0.9;
    return total;
  };

  // ✅ Hàm lưu đơn hàng (gọi sau khi thanh toán Momo thành công)
  const saveOrder = async () => {
    const res = await fetch(`${API_ORDER_URL}/api/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        address,
        gioiTinh: 1,
        cart,
        total: applyCoupon(),
        paymentMethod: "momo", // ✅ đúng loại
        // userId: 123,         // nếu có login
      }),
    });

    const data = await res.json();

    if (res.ok && data.maHoaDon) {
      Alert.alert("✅ Thành công", "Đặt hàng & thanh toán Momo thành công!");
      clearCart();
      router.push("/success");
    } else {
      Alert.alert("❌ Lỗi", "Thanh toán thành công nhưng không lưu đơn hàng.");
    }
  };

  // ✅ Hàm kiểm tra trạng thái Momo
  const checkTransactionStatus = async (orderId: string, requestId: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/payment/transaction-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, requestId }),
      });

      const data = await res.json();
      console.log("Trạng thái giao dịch:", data);

      if (res.ok && data.resultCode === 0) {
        await saveOrder();
      } else {
        Alert.alert("❌ Thất bại", "Thanh toán Momo thất bại.");
      }
    } catch (err) {
      console.error("Lỗi khi kiểm tra trạng thái:", err);
      Alert.alert("Lỗi", "Không kiểm tra được trạng thái giao dịch.");
    }
  };

  const handleOrder = async () => {
  if (!name || !phone || !address) {
    Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (cart.length === 0) {
    Alert.alert("Giỏ hàng trống", "Vui lòng thêm sản phẩm vào giỏ hàng!");
    return;
  }

  setLoading(true);

  try {
    // ✅ Lấy userId từ AsyncStorage
    const storedUser = await AsyncStorage.getItem("user");
     if (!storedUser) {
        Alert.alert("⚠️ Bạn cần đăng nhập để đặt hàng!");
        return;
     }
    const user = JSON.parse(storedUser);
    const userId = user?.id;

    if (!userId) {
      Alert.alert("⚠️ Bạn cần đăng nhập để đặt hàng!");
      return;
    }

    const totalAmount = applyCoupon();

    const orderData = {
      name,
      phone,
      address,
      gioiTinh: 1,
      cart,
      total: totalAmount,
      paymentMethod,
      userId, // ✅ TRUYỀN USERID vào backend!
    };

    // ✅ COD
    if (paymentMethod === "cod") {
      const res = await fetch(`${API_ORDER_URL}/api/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.ok && data.maHoaDon) {
        Alert.alert(
          "✅ Thành công",
          `Đặt hàng thành công!\nTổng: ${totalAmount.toLocaleString()}₫`
        );
        clearCart();
        router.push("/success");
      } else {
        Alert.alert("❌ Lỗi", data.message || "Đặt hàng thất bại!");
      }
    }

    // ✅ Momo
    else if (paymentMethod === "momo") {
      const res = await fetch(`${API_BASE_URL}/payment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalAmount,
          orderInfo: `Thanh toán đơn hàng #${Date.now()}`,
        }),
      });

      const data = await res.json();

      if (res.ok && data.payUrl) {
        Linking.openURL(data.payUrl);

        setTimeout(() => {
          checkTransactionStatus(data.orderId, data.requestId);
        }, 10000);
      } else {
        Alert.alert("❌ Lỗi", "Không tạo được yêu cầu thanh toán Momo.");
      }
    }

    // ❌ Không hợp lệ
    else {
      Alert.alert("Lỗi", "Phương thức thanh toán không hợp lệ.");
    }
  } catch (err) {
    console.error("Lỗi đặt hàng:", err);
    Alert.alert("Lỗi", "Đã xảy ra lỗi khi đặt hàng.");
  } finally {
    setLoading(false);
  }
};


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Thông tin nhận hàng</Text>
      <TextInput
        placeholder="Họ và tên"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Số điện thoại"
        style={styles.input}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        placeholder="Địa chỉ giao hàng"
        style={styles.input}
        value={address}
        onChangeText={setAddress}
      />

      <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
      <View style={styles.paymentMethods}>
        {["cod", "momo", "card"].map((method) => (
          <TouchableOpacity
            key={method}
            style={[styles.paymentBtn, paymentMethod === method && styles.active]}
            onPress={() => setPaymentMethod(method)}
          >
            <Text style={styles.paymentText}>
              {method === "cod"
                ? "💵 COD"
                : method === "momo"
                ? "📱 Momo"
                : "💳 Thẻ"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Mã giảm giá</Text>
      <View style={styles.couponRow}>
        <TextInput
          placeholder="Nhập mã khuyến mãi"
          style={[styles.input, { flex: 1 }]}
          value={coupon}
          onChangeText={setCoupon}
        />
      </View>

      <View style={styles.summary}>
        <Text style={styles.total}>Tạm tính: {total.toLocaleString()}₫</Text>
        {coupon === "SALE10" && <Text style={styles.discount}>Giảm giá: -10%</Text>}
        <Text style={styles.final}>Tổng: {applyCoupon().toLocaleString()}₫</Text>
      </View>

      <TouchableOpacity
        style={styles.orderBtn}
        onPress={handleOrder}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.orderText}>Xác nhận đặt hàng</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
    color: "#0a2f5c",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  paymentMethods: { flexDirection: "row", justifyContent: "space-between" },
  paymentBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },
  active: { borderColor: "#2196F3", backgroundColor: "#e6f0ff" },
  paymentText: { fontSize: 14, fontWeight: "600" },
  couponRow: { flexDirection: "row", alignItems: "center" },
  summary: { marginTop: 20, borderTopWidth: 1, borderColor: "#ddd", paddingTop: 12 },
  total: { fontSize: 15, marginBottom: 4 },
  discount: { fontSize: 14, color: "red", marginBottom: 4 },
  final: { fontSize: 18, fontWeight: "bold", color: "#2196F3" },
  orderBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  orderText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
