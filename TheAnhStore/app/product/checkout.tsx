import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  Modal,
  Image,
  FlatList,
} from "react-native";
import { useCart } from "../../context/CartContext";
import { useRouter } from "expo-router";
import { API_BASE_URL, API_ORDER_URL } from "../../utils/config";

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, clearCart, discount, selectedCode } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  // ATM form
  const [atmInfo, setAtmInfo] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  // Modal chọn ngân hàng
  const [bankModalVisible, setBankModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState<{ id: string; name: string; logo?: any } | null>(null);

  // Danh sách ngân hàng (thêm ảnh vào assets/banks/ hoặc thay bằng uri)
const banks = [
  { id: "vcb", name: "", logo: require("../../assets/img/banks/vietcombank.png") },
  { id: "mb", name: "", logo: require("../../assets/img/banks/mbbank.png") },
  { id: "vtb", name: "", logo: require("../../assets/img/banks/viettinbank.png") },
  { id: "tcb", name: "", logo: require("../../assets/img/banks/techcombank.png") },
  { id: "agr", name: "", logo: require("../../assets/img/banks/agribank.png") },
  { id: "bidv", name: "", logo: require("../../assets/img/banks/bidv.png") },
  { id: "namabank", name: "", logo: require("../../assets/img/banks/namabank.png") },
];



  // ✅ Lấy thông tin người dùng từ AsyncStorage
  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          setUser(parsed);
          setName(parsed.name || "");
          setPhone(parsed.soDienThoai || "");
          setAddress(parsed.diaChi || "");
        }
      } catch (err) {
        console.error("Lỗi khi load thông tin người dùng:", err);
      }
    };
    loadUserInfo();
  }, []);

  // ✅ Tính toán tiền
 // ✅ Tính toán tiền (phí ship chỉ tính nếu thanh toán khi nhận hàng)
const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
const baseShippingFee = cart.length === 1 ? 30000 : cart.length >= 2 ? 20000 : 0;

// Nếu thanh toán qua ví Momo hoặc thẻ ATM thì miễn phí ship
const shippingFee = paymentMethod === "cod" ? baseShippingFee : 0;

const discountAmount = (subtotal * discount) / 100;
const total = subtotal - discountAmount + shippingFee;


  // ✅ Lưu đơn hàng (gửi kèm bankName nếu có)
  const saveOrder = async (paymentMethodUsed = "momo") => {
    const storedUser = await AsyncStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;
    const userId = user?.id;

    const res = await fetch(`${API_BASE_URL}/api/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        address,
        gioiTinh: 1,
        cart,
        total,
        discount,
        coupon: selectedCode,
        paymentMethod: paymentMethodUsed,
        userId,
        shippingFee,
        bankName: selectedBank?.name || null,
      }),
    });

    const data = await res.json();

    if (res.ok && data.maHoaDon) {
      Alert.alert("✅ Thành công", "Đặt hàng & thanh toán thành công!");
      clearCart();
      router.push("/success");
    } else {
      Alert.alert("❌ Lỗi", data.message || "Không lưu được đơn hàng.");
    }
  };

  // ✅ Kiểm tra trạng thái Momo
  const checkTransactionStatus = async (orderId: string, requestId: string) => {
    try {
      const res = await fetch(`${API_ORDER_URL}/payment/transaction-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, requestId }),
      });

      const data = await res.json();
      console.log("Trạng thái giao dịch:", data);

      if (res.ok && data.resultCode === 0) {
        await saveOrder("momo");
      } else {
        Alert.alert("❌ Thất bại", "Thanh toán Momo thất bại.");
      }
    } catch (err) {
      console.error("Lỗi kiểm tra trạng thái:", err);
      Alert.alert("Lỗi", "Không kiểm tra được trạng thái giao dịch.");
    }
  };

  // ✅ Xử lý đặt hàng
  const handleOrder = async () => {
    if (!name || !phone || !address) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin nhận hàng!");
      return;
    }

    if (cart.length === 0) {
      Alert.alert("Giỏ hàng trống", "Vui lòng thêm sản phẩm vào giỏ hàng!");
      return;
    }

    setLoading(true);

    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (!storedUser) {
        Alert.alert("⚠️ Bạn cần đăng nhập để đặt hàng!");
        setLoading(false);
        return;
      }

      const user = JSON.parse(storedUser);
      const userId = user?.id;

      const orderData = {
        name,
        phone,
        address,
        gioiTinh: 1,
        cart,
        total,
        discount,
        coupon: selectedCode,
        paymentMethod,
        userId,
        shippingFee,
        bankName: selectedBank?.name || null,
      };

      // ✅ COD
      if (paymentMethod === "cod") {
        const res = await fetch(`${API_BASE_URL}/api/checkout`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        });

        const data = await res.json();

        if (res.ok && data.maHoaDon) {
          Alert.alert("✅ Thành công", `Đặt hàng thành công!\nTổng: ${total.toLocaleString()}₫`);
          clearCart();
          router.push("/success");
        } else {
          Alert.alert("❌ Lỗi", data.message || "Đặt hàng thất bại!");
        }
      }
      // ✅ Momo
      else if (paymentMethod === "momo") {
        const res = await fetch(`${API_ORDER_URL}/payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: total,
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
      // ✅ ATM (giả lập) - có chọn bank trước
      else if (paymentMethod === "card") {
        // Nếu muốn bắt buộc chọn ngân hàng trước:
        if (!selectedBank) {
          Alert.alert("Chọn ngân hàng", "Vui lòng chọn ngân hàng trước khi nhập thẻ.");
          setLoading(false);
          return;
        }

        if (
          !atmInfo.cardNumber ||
          !atmInfo.cardName ||
          !atmInfo.expiry ||
          !atmInfo.cvv
        ) {
          Alert.alert("Thiếu thông tin", "Vui lòng nhập đầy đủ thông tin thẻ!");
          setLoading(false);
          return;
        }

        if (atmInfo.cardNumber.replace(/\s/g, "").length < 16 || atmInfo.cvv.length < 3) {
          Alert.alert("Lỗi", "Thông tin thẻ không hợp lệ!");
          setLoading(false);
          return;
        }

        // Giả lập thành công
        Alert.alert(
          "💳 Thanh toán thành công",
          `Giao dịch qua ${selectedBank.name} (giả lập) đã hoàn tất!`
        );

        await saveOrder("atm");
      } else {
        Alert.alert("Lỗi", "Phương thức thanh toán không hợp lệ.");
      }
    } catch (err) {
      console.error("Lỗi đặt hàng:", err);
      Alert.alert("Lỗi", "Đã xảy ra lỗi khi đặt hàng.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4da6ff" />
        <Text>Đang tải thông tin người dùng...</Text>
      </View>
    );
  }

  // Render logo bank item
  const renderBankItem = ({ item }: { item: { id: string; name: string; logo?: any } }) => (
    <TouchableOpacity
      style={styles.bankItem}
      onPress={() => {
        setSelectedBank(item);
        setBankModalVisible(false);
      }}
    >
      {item.logo ? (
        <Image source={item.logo} style={styles.bankLogo} resizeMode="contain" />
      ) : (
        <View style={styles.bankLogoPlaceholder}><Text>{item.name}</Text></View>
      )}
      <Text style={styles.bankName} numberOfLines={1}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🧾 Xác nhận đơn hàng</Text>

      <View style={styles.card}>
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
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
        <View style={styles.paymentMethods}>
          {["cod", "momo", "card"].map((method) => (
            <TouchableOpacity
              key={method}
              style={[
                styles.paymentBtn,
                paymentMethod === method && styles.active,
              ]}
              onPress={() => setPaymentMethod(method)}
            >
              <Text style={styles.paymentText}>
                {method === "cod"
                  ? "💵 Thanh toán khi nhận hàng"
                  : method === "momo"
                  ? "📱 Ví Momo"
                  : "💳 Thẻ ngân hàng (ATM / Visa / MasterCard)"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nếu chọn card: hiển thị nút chọn ngân hàng + form */}
        {paymentMethod === "card" && (
          <View style={{ marginTop: 12 }}>
            <TouchableOpacity
              style={styles.chooseBankBtn}
              onPress={() => setBankModalVisible(true)}
            >
              <Text style={{ fontWeight: "600" }}>
                {selectedBank ? `Ngân hàng: ${selectedBank.name}` : "Chọn ngân hàng"}
              </Text>
            </TouchableOpacity>

            {/* Form nhập thẻ (giữ giống trước) */}
            <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Thông tin thẻ ngân hàng</Text>
            <TextInput
              placeholder="Số thẻ (16 số)"
              style={styles.input}
              keyboardType="number-pad"
              maxLength={19}
              value={atmInfo.cardNumber}
              onChangeText={(text) =>
                setAtmInfo({ ...atmInfo, cardNumber: text.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim() })
              }
            />
            <TextInput
              placeholder="Tên chủ thẻ (in hoa)"
              style={styles.input}
              autoCapitalize="characters"
              value={atmInfo.cardName}
              onChangeText={(text) => setAtmInfo({ ...atmInfo, cardName: text })}
            />
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TextInput
                placeholder="MM/YY"
                style={[styles.input, { flex: 1, marginRight: 8 }]}
                maxLength={5}
                value={atmInfo.expiry}
                onChangeText={(text) => setAtmInfo({ ...atmInfo, expiry: text })}
              />
              <TextInput
                placeholder="CVV"
                style={[styles.input, { flex: 1 }]}
                keyboardType="number-pad"
                maxLength={3}
                value={atmInfo.cvv}
                onChangeText={(text) => setAtmInfo({ ...atmInfo, cvv: text })}
              />
            </View>
            <Text style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
              Hỗ trợ thẻ nội địa (NAPAS) và quốc tế (Visa / MasterCard)
            </Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tóm tắt đơn hàng</Text>
        <Text style={styles.total}>Tạm tính: {subtotal.toLocaleString()}₫</Text>
<Text style={styles.total}>
  Phí vận chuyển:{" "}
  {paymentMethod === "cod"
    ? `${shippingFee.toLocaleString()}₫`
    : "Miễn phí (thanh toán online)"}
</Text>
        {discount > 0 && (
          <Text style={styles.discount}>
            Giảm giá ({selectedCode}): -{discountAmount.toLocaleString()}₫
          </Text>
        )}
        <Text style={styles.final}>Tổng thanh toán: {total.toLocaleString()}₫</Text>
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

      {/* Modal chọn ngân hàng */}
      <Modal
        visible={bankModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setBankModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Chọn ngân hàng</Text>

            <FlatList
              data={banks}
              keyExtractor={(i) => i.id}
              renderItem={renderBankItem}
              numColumns={3}
              contentContainerStyle={{ paddingVertical: 8 }}
            />

            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setBankModalVisible(false)}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#003366",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#00509e",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  paymentMethods: { flexDirection: "column", gap: 8 },
  paymentBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  active: { borderColor: "#2196F3", backgroundColor: "#e6f2ff" },
  paymentText: { fontSize: 15, fontWeight: "600" },
  chooseBankBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  bankItem: {
    width: "30%",
    marginHorizontal: "1.5%",
    alignItems: "center",
    marginVertical: 8,
  },
  bankLogo: { width: 64, height: 36, marginBottom: 6 },
  bankLogoPlaceholder: {
    width: 64,
    height: 36,
    marginBottom: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
    borderRadius: 4,
  },
  bankName: { fontSize: 12, textAlign: "center" },
  total: { fontSize: 15, marginBottom: 4 },
  discount: { fontSize: 14, color: "green", marginBottom: 4 },
  final: { fontSize: 18, fontWeight: "bold", color: "#2196F3" },
  orderBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  orderText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  /* Modal styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 16,
    maxHeight: "70%",
  },
  modalTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  modalClose: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
});
