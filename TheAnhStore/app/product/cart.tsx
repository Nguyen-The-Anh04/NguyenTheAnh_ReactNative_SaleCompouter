// import { useRouter } from 'expo-router';
// import React from "react";
// import {
//     FlatList,
//     Image,
//     ListRenderItem,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View
// } from "react-native";
// import { CartItem, useCart } from "../context/CartContext"; // 👈 dùng CartItem

// export default function CartScreen() {
//     const router = useRouter();
//   const { cart, removeFromCart, updateQuantity } = useCart();

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const renderItem: ListRenderItem<CartItem> = ({ item }) => (
//     <View style={styles.item}>
//       <Image source={item.image} style={styles.image} />
//       <View style={{ flex: 1, marginLeft: 10 }}>
//         <Text style={styles.name}>{item.name}</Text>
//         <Text style={styles.price}>{item.price.toLocaleString()}₫</Text>

//         {/* Số lượng */}
//         <View style={styles.quantityContainer}>
//           <TouchableOpacity
//             onPress={() =>
//               item.quantity > 1
//                 ? updateQuantity(item.id, item.quantity - 1)
//                 : removeFromCart(item.id)
//             }
//             style={styles.qtyBtn}
//           >
//             <Text style={styles.qtyText}>-</Text>
//           </TouchableOpacity>

//           <Text style={styles.qtyText}>{item.quantity}</Text>

//           <TouchableOpacity
//             onPress={() => updateQuantity(item.id, item.quantity + 1)}
//             style={styles.qtyBtn}
//           >
//             <Text style={styles.qtyText}>+</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Xóa */}
//       <TouchableOpacity onPress={() => removeFromCart(item.id)}>
//         <Text style={styles.remove}>X</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={cart}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id.toString()}
//         ListEmptyComponent={
//           <Text style={styles.empty}>🛒 Giỏ hàng của bạn đang trống</Text>
//         }
//       />

//       {cart.length > 0 && (
//         <View style={styles.footer}>
//           <Text style={styles.total}>Tổng: {total.toLocaleString()}₫</Text>
//          <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push('/checkout')}>
//   <Text style={styles.checkoutText}>Tiến hành thanh toán</Text>
// </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 12, backgroundColor: "#fff" },
//   item: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 12,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 10,
//     padding: 10,
//   },
//   image: { width: 70, height: 70, resizeMode: "contain" },
//   name: { fontSize: 14, fontWeight: "600", color: "#333" },
//   price: { fontSize: 13, color: "#2196F3", marginVertical: 4 },
//   quantityContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 4,
//   },
//   qtyBtn: {
//     backgroundColor: "#ddd",
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 4,
//     marginHorizontal: 4,
//   },
//   qtyText: { fontSize: 14, fontWeight: "bold" },
//   remove: { color: "red", fontSize: 18, fontWeight: "bold", marginLeft: 10 },
//   empty: {
//     textAlign: "center",
//     fontSize: 16,
//     marginTop: 40,
//     color: "#555",
//   },
//   footer: {
//     padding: 12,
//     borderTopWidth: 1,
//     borderTopColor: "#ccc",
//     backgroundColor: "#fff",
//   },
//   total: {
//     fontSize: 16,
//     fontWeight: "bold",
//     textAlign: "right",
//     marginBottom: 10,
//   },
//   checkoutBtn: {
//     backgroundColor: "#2196F3",
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   checkoutText: {
//     textAlign: "center",
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 16,
//   },
// });
