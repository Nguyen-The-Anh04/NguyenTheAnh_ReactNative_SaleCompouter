import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { CartItem, useCart } from "../../context/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, discount, setDiscount, selectedCode, setSelectedCode } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 45000 ? 0 : 15000;
  const freeshipExtra = subtotal >= 200000;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount + shippingFee;

  const promoCodes = [
    { code: "SHOP15", label: "SHOP15 - Giảm 5% cho mọi đơn", min: 0, discount: 5 },
    { code: "VIP23", label: "VIP23 - Giảm 15% (đơn > 300.000.000₫)", min: 300_000_000, discount: 15 },
    { code: "KING34", label: "KING34 - Giảm 25% (đơn > 300.000.000₫)", min: 300_000_000, discount: 25 },
  ];

  const handleSelectCode = (code: string) => {
    setSelectedCode(code);
    const selected = promoCodes.find((c) => c.code === code);
    if (selected) {
      if (subtotal >= selected.min) {
        setDiscount(selected.discount);
        Alert.alert("🎉 Mã hợp lệ", `Áp dụng giảm ${selected.discount}%`);
      } else {
        setDiscount(0);
        Alert.alert("⚠️ Không đủ điều kiện", `Đơn hàng cần trên ${selected.min.toLocaleString()}₫ để dùng mã này`);
      }
    }
  };


  const renderItem: ListRenderItem<CartItem> = ({ item }) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>Hàng chính hãng - Bảo hành 12 tháng</Text>
        <Text style={styles.price}>{item.price.toLocaleString()}₫</Text>

        {/* Số lượng */}
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={() =>
              item.quantity > 1
                ? updateQuantity(item.id, item.quantity - 1)
                : removeFromCart(item.id)
            }
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyNumber}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        {item.quantity <= 5 && (
          <Text style={styles.lowStock}>⚠️ Chỉ còn ít sản phẩm</Text>
        )}
      </View>

      {/* Xóa + Wishlist */}
      <View style={styles.actionBtns}>
        <TouchableOpacity onPress={() => removeFromCart(item.id)}>
          <Text style={styles.remove}>🗑</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Đã lưu", "Sản phẩm đã thêm vào danh sách yêu thích")
          }
        >
          <Text style={styles.wishlist}>♡</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.summaryText}>🛍 Bạn có {totalItems} sản phẩm</Text>

      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>Giỏ hàng của bạn đang trống</Text>
        }
      />

      {cart.length > 0 && (
        <View style={styles.footer}>
          {/* Phí vận chuyển */}
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Phí vận chuyển</Text>
            <Text style={styles.value}>
              {shippingFee === 0 ? "Miễn phí" : `${shippingFee.toLocaleString()}₫`}
            </Text>
          </View>

          {freeshipExtra && (
            <Text style={styles.freeShip}>🎁 Mã khuyến mại của shop!</Text>
          )}

          {/* Combo mã khuyến mãi */}
          <Text style={[styles.label, { marginTop: 10 }]}>Chọn mã khuyến mãi:</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={selectedCode}
              onValueChange={(itemValue) => handleSelectCode(itemValue)}
            >
              <Picker.Item label="-- Chọn mã giảm giá --" value={null} />
              {promoCodes.map((code) => (
                <Picker.Item
                  key={code.code}
                  label={
                    subtotal >= code.min
                      ? code.label
                      : `${code.label} (Không đủ điều kiện)`
                  }
                  value={code.code}
                  color={subtotal >= code.min ? "#000" : "#aaa"}
                />
              ))}
            </Picker>
          </View>

          {/* Tạm tính */}
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Tạm tính</Text>
            <Text style={styles.value}>{subtotal.toLocaleString()}₫</Text>
          </View>

          {/* Giảm giá */}
          {discount > 0 && (
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Giảm giá ({discount}%)</Text>
              <Text style={[styles.value, { color: "green" }]}>
                -{discountAmount.toLocaleString()}₫
              </Text>
            </View>
          )}

          {/* Tổng cộng */}
          <View style={styles.rowBetween}>
            <Text style={styles.totalLabel}>Tổng cộng</Text>
            <Text style={styles.totalValue}>{total.toLocaleString()}₫</Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => router.push("/product/checkout")}
          >
            <Text style={styles.checkoutText}>Mua hàng ({totalItems})</Text>
          </TouchableOpacity>

          {/* Nút tiếp tục mua sắm */}
          <TouchableOpacity
            style={[styles.checkoutBtn, { marginBottom: 8, backgroundColor: "#4CAF50" }]}
            onPress={() => router.push("/")}
          >         
            <Text style={styles.checkoutText}>🛍 Tiếp tục mua sắm</Text>
        </TouchableOpacity>


        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#fff" },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  image: { width: 70, height: 70, resizeMode: "contain" },
  name: { fontSize: 14, fontWeight: "600", color: "#333" },
  desc: { fontSize: 12, color: "#777", marginTop: 2 },
  price: { fontSize: 13, color: "#2196F3", marginVertical: 4 },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  qtyBtn: {
    backgroundColor: "#ddd",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  qtyText: { fontSize: 14, fontWeight: "bold" },
  qtyNumber: { fontSize: 14, fontWeight: "600", color: "#333" },
  lowStock: { fontSize: 12, color: "red", marginTop: 4 },
  actionBtns: { justifyContent: "space-between", alignItems: "center" },
  remove: { fontSize: 20, marginVertical: 4 },
  wishlist: { fontSize: 20, marginVertical: 4 },
  empty: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 40,
    color: "#555",
  },
  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    backgroundColor: "#fff",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  label: { fontSize: 14, color: "#555" },
  value: { fontSize: 14, fontWeight: "600", color: "#333" },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginVertical: 6,
  },
  freeShip: { fontSize: 13, color: "green", marginTop: 4 },
  totalLabel: { fontSize: 15, fontWeight: "bold", color: "#222" },
  totalValue: { fontSize: 16, fontWeight: "bold", color: "#2196F3" },
  checkoutBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  checkoutText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  summaryText: { fontSize: 14, marginBottom: 8, color: "#555" },
});
