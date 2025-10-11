// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { API_BASE_URL } from "../../utils/config";
// import { IMAGE_BASE_URL } from "../../utils/config";

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   image: string;
//   alreadyReviewed?: boolean;
// }

// interface Review {
//   rating: number;
//   comment: string;
// }

// const ReviewScreen = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [reviews, setReviews] = useState<Record<number, Review>>({});
//   const [loading, setLoading] = useState(true);
//   const [userId, setUserId] = useState<number | null>(null);

//   // ✅ Lấy userId từ AsyncStorage
//   useEffect(() => {
//     const fetchUserId = async () => {
//       const id = await AsyncStorage.getItem('userId');
//       console.log("📌 AsyncStorage userId:", id);
//       if (id) setUserId(Number(id));
//       else setLoading(false);
//     };
//     fetchUserId();
//   }, []);

//   // ✅ Hàm gọi API lấy sản phẩm đã mua và giao thành công
//   const fetchPurchasedProducts = async () => {
//     if (!userId) {
//       console.log("❌ userId chưa có -> không gọi API");
//       return;
//     }

//     try {
// const url = `${API_BASE_URL}/api/hoadon/user/${userId}/products`;
//       console.log("🔍 Gọi API:", url);

//       const res = await fetch(url);
//       if (!res.ok) throw new Error("Lỗi khi tải sản phẩm");

//       const data = await res.json();
//       console.log("✅ Dữ liệu sản phẩm:", data);
//       setProducts(data);
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Gọi khi userId có giá trị
//   useEffect(() => {
//     if (userId) {
//       fetchPurchasedProducts();
//     }
//   }, [userId]);

//   // ✅ Gọi lại API sau khi đánh giá
//   const reloadPurchasedProducts = async () => {
//     if (!userId) return;
//     try {
//       const res = await fetch(`${API_BASE_URL}/api/orders/user/${userId}/products`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       console.error("❌ Reload error:", err);
//     }
//   };

//   // ✅ Cập nhật nội dung đánh giá (số sao và nhận xét)
//   const handleChangeReview = (productId: number, field: 'rating' | 'comment', value: string) => {
//     setReviews(prev => ({
//       ...prev,
//       [productId]: {
//         ...prev[productId],
//         [field]: field === 'rating' ? Number(value) : value,
//       },
//     }));
//   };

//   // ✅ Gửi đánh giá lên server
//   const submitReview = async (productId: number) => {
//     const review = reviews[productId];
//     if (!review || !review.rating) {
//       Alert.alert('Lỗi', 'Vui lòng chọn đánh giá sao');
//       return;
//     }
//     try {
//       const res = await fetch(`${API_BASE_URL}/api/danhgia`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           UserID: userId,
//           SanPhamID: productId,
//           SoSao: review.rating,
//           NoiDung: review.comment || '',
//         }),
//       });

//       if (!res.ok) throw new Error('Gửi đánh giá thất bại');

//       Alert.alert('Thành công', 'Đánh giá đã được gửi');

//       // ✅ Gọi lại API để cập nhật trạng thái đã đánh giá
//       await reloadPurchasedProducts();
//     } catch (err) {
//       console.log("❌ Submit error:", err);
//       Alert.alert('Lỗi', 'Gửi đánh giá thất bại');
//     }
//   };

//   if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={products}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.productCard}>
//             <Image
//               source={{ uri: `${IMAGE_BASE_URL}/${item.image}` }}
//               resizeMode="cover"
//               style={{ width: 120, height: 120 }}
//             />
//             <Text style={styles.name}>{item.name}</Text>
//             <Text style={styles.price}>{item.price.toLocaleString()} VNĐ</Text>

//             {item.alreadyReviewed ? (
//               <Text style={{ color: 'green', marginTop: 5 }}>Đã đánh giá</Text>
//             ) : (
//               <View style={styles.reviewForm}>
//                 <Text>Đánh giá sao (1-5):</Text>
//                 <TextInput
//                   style={styles.input}
//                   keyboardType="numeric"
//                   maxLength={1}
//                   placeholder="1-5"
//                   value={reviews[item.id]?.rating?.toString() || ''}
//                   onChangeText={text => handleChangeReview(item.id, 'rating', text)}
//                 />
//                 <TextInput
//                   style={[styles.input, { height: 60 }]}
//                   placeholder="Nhận xét"
//                   multiline
//                   value={reviews[item.id]?.comment || ''}
//                   onChangeText={text => handleChangeReview(item.id, 'comment', text)}
//                 />
//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={() => submitReview(item.id)}
//                 >
//                   <Text style={styles.buttonText}>Gửi đánh giá</Text>
//                 </TouchableOpacity>
//               </View>
//             )}
//           </View>
//         )}
//         ListEmptyComponent={<Text>Bạn chưa mua sản phẩm nào</Text>}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10, backgroundColor: '#fff' },
//   productCard: { marginBottom: 20, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
//   image: { width: '100%', height: 150, resizeMode: 'contain', borderRadius: 8 },
//   name: { fontSize: 16, fontWeight: 'bold', marginVertical: 5 },
//   price: { fontSize: 14, color: '#333' },
//   reviewForm: { marginTop: 10 },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginTop: 5 },
//   button: { marginTop: 5, backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center' },
//   buttonText: { color: '#fff', fontWeight: 'bold' },
// });

// export default ReviewScreen;



import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FontAwesome } from "@expo/vector-icons";
import { API_BASE_URL, IMAGE_BASE_URL } from "../../utils/config";

interface Product {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number;
  HinhAnh: string;
  DanhGiaID?: number | null;
  SoSao?: number | null;
  DanhGiaNoiDung?: string | null;
  NgayTao?: string | null;
  PhanHoiNoiDung?: string | null;
  NgayPhanHoi?: string | null;
}

interface Review {
  rating: number;
  comment: string;
}

export default function UserReviewList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Record<number, Review>>({});
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<number | null>(null);
  const [thankYouVisible, setThankYouVisible] = useState(false);
  const [reviewingAgain, setReviewingAgain] = useState<number | null>(null);

  useEffect(() => {
    const fetchUserId = async () => {
      const id = await AsyncStorage.getItem("userId");
      if (id) setUserId(Number(id));
      else setLoading(false);
    };
    fetchUserId();
  }, []);

  useEffect(() => {
    if (userId) fetchProducts();
  }, [userId]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/danhgia/user/${userId}`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("❌ Lỗi khi tải sản phẩm:", error);
    } finally {
      setLoading(false);
    }
  };

  const reloadProducts = async () => {
    if (!userId) return;
    const res = await fetch(`${API_BASE_URL}/api/danhgia/user/${userId}`);
    const data = await res.json();
    setProducts(data);
  };

  const handleChangeReview = (
    productId: number,
    field: "rating" | "comment",
    value: string
  ) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: field === "rating" ? Number(value) : value,
      },
    }));
  };

  const submitReview = async (productId: number) => {
    const review = reviews[productId];
    if (!review || !review.rating) {
      Alert.alert("Lỗi", "Vui lòng chọn số sao đánh giá");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/danhgia`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UserID: userId,
          SanPhamID: productId,
          SoSao: review.rating,
          NoiDung: review.comment || "",
        }),
      });

      if (!res.ok) throw new Error("Gửi đánh giá thất bại");

      setThankYouVisible(true);
      setTimeout(() => setThankYouVisible(false), 2000);
      setReviewingAgain(null);
      await reloadProducts();
    } catch (err) {
      console.log("❌ Submit error:", err);
      Alert.alert("Lỗi", "Gửi đánh giá thất bại");
    }
  };

  const StarRating = ({
    rating,
    onChange,
  }: {
    rating: number;
    onChange: (value: number) => void;
  }) => (
    <View style={{ flexDirection: "row", marginTop: 5 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onChange(star)}>
          <FontAwesome
            name={star <= rating ? "star" : "star-o"}
            size={24}
            color={star <= rating ? "#FFD700" : "#ccc"}
            style={{ marginRight: 5 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      {thankYouVisible && (
        <View style={styles.thankYouPopup}>
          <Text style={styles.popupText}>🎉 Cảm ơn bạn đã đánh giá!</Text>
        </View>
      )}

      <FlatList
        data={products}
        keyExtractor={(item, index) =>
          item.MaSanPham ? item.MaSanPham.toString() : index.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: `${IMAGE_BASE_URL}/${item.HinhAnh}` }}
              style={styles.image}
              resizeMode="cover"
            />

            <Text style={styles.title}>{item.TenSanPham}</Text>
            <Text style={styles.price}>
              {item.Gia ? `${item.Gia.toLocaleString()} VNĐ` : "Đang cập nhật"}
            </Text>

            {/* ĐÃ ĐÁNH GIÁ */}
            {item.DanhGiaID && reviewingAgain !== item.MaSanPham ? (
              <>
                <Text style={styles.status}>✅ Đã đánh giá</Text>
                <Text style={styles.star}>⭐ {item.SoSao} sao</Text>
                <Text style={styles.comment}>{item.DanhGiaNoiDung}</Text>
                <Text style={styles.date}>
                  🕓 {new Date(item.NgayTao!).toLocaleString()}
                </Text>

                {item.PhanHoiNoiDung ? (
                  <View style={styles.replyBox}>
                    <Text style={styles.replyTitle}>💬 Phản hồi từ Admin:</Text>
                    <Text style={styles.replyText}>{item.PhanHoiNoiDung}</Text>
                    <Text style={styles.replyDate}>
                      {new Date(item.NgayPhanHoi!).toLocaleString()}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.noReply}>⏳ Chưa có phản hồi</Text>
                )}

                {/* Nút GỬI ĐÁNH GIÁ TIẾP */}
                <TouchableOpacity
                  style={styles.buttonSecondary}
                  onPress={() => setReviewingAgain(item.MaSanPham)}
                >
                  <Text style={styles.buttonText}>📝 Gửi đánh giá tiếp</Text>
                </TouchableOpacity>
              </>
            ) : (
              // CHƯA ĐÁNH GIÁ HOẶC ĐANG GỬI LẠI
              <View style={styles.reviewForm}>
                <Text>Đánh giá sao:</Text>
                <StarRating
                  rating={reviews[item.MaSanPham]?.rating || 0}
                  onChange={(value: number) =>
                    handleChangeReview(
                      item.MaSanPham,
                      "rating",
                      value.toString()
                    )
                  }
                />

                <TextInput
                  style={[styles.input, { height: 60 }]}
                  placeholder="Nhận xét của bạn..."
                  multiline
                  value={reviews[item.MaSanPham]?.comment || ""}
                  onChangeText={(text) =>
                    handleChangeReview(item.MaSanPham, "comment", text)
                  }
                />
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => submitReview(item.MaSanPham)}
                >
                  <Text style={styles.buttonText}>Gửi đánh giá</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={<Text>Bạn chưa mua sản phẩm nào</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  image: { width: "100%", height: 160, borderRadius: 6 },
  title: { fontSize: 16, fontWeight: "bold", marginVertical: 5 },
  price: { color: "#333" },
  status: { color: "green", marginTop: 4 },
  star: { color: "#FFD700", marginTop: 4 },
  comment: { marginTop: 4 },
  date: { color: "#888", fontSize: 12, marginTop: 4 },
  reviewForm: { marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8,
    marginTop: 5,
  },
  button: {
    marginTop: 8,
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonSecondary: {
    marginTop: 8,
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  replyBox: {
    backgroundColor: "#f0f9ff",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  replyTitle: { color: "#007bff", fontWeight: "bold" },
  replyText: { marginTop: 5 },
  replyDate: { marginTop: 4, fontSize: 11, color: "#999" },
  noReply: { marginTop: 6, fontStyle: "italic", color: "#777" },
  thankYouPopup: {
    position: "absolute",
    top: 50,
    left: "10%",
    right: "10%",
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 8,
    zIndex: 999,
    alignItems: "center",
  },
  popupText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});





// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   StyleSheet,
//   Image,
//   ActivityIndicator,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { API_BASE_URL, IMAGE_BASE_URL } from "../../utils/config";

// export default function UserReviewList() {
//   const [reviews, setReviews] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [userId, setUserId] = useState<number | null>(null);

//   useEffect(() => {
//     const fetchUserId = async () => {
//       const id = await AsyncStorage.getItem("userId");
//       if (id) setUserId(Number(id));
//       else setLoading(false);
//     };
//     fetchUserId();
//   }, []);

//   useEffect(() => {
//     if (userId) fetchReviews();
//   }, [userId]);

//   const fetchReviews = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/api/danhgia/user/${userId}`);
//       const data = await res.json();
//       setReviews(data);
//     } catch (error) {
//       console.error("❌ Lỗi khi tải đánh giá:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading)
//     return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

//   const renderItem = ({ item }: any) => (
//     <View style={styles.card}>
//       {/* ✅ Phần thông tin sản phẩm */}
//       <View style={styles.header}>
//         {item.HinhAnh ? (
//           <Image
//             source={{ uri: `${IMAGE_BASE_URL}/${item.HinhAnh}` }}
//             style={styles.image}
//           />
//         ) : (
//           <View style={[styles.image, { backgroundColor: "#eee" }]} />
//         )}
//         <View style={{ flex: 1, marginLeft: 10 }}>
//           <Text style={styles.productName}>{item.TenSanPham}</Text>
//           <Text style={styles.price}>
//             {item.Gia?.toLocaleString() ?? 0} VNĐ
//           </Text>
//         </View>
//       </View>

//       {/* ✅ Nội dung đánh giá */}
//       <Text style={styles.star}>⭐ {item.SoSao} sao</Text>
//       {item.DanhGiaNoiDung ? (
//         <Text style={styles.comment}>{item.DanhGiaNoiDung}</Text>
//       ) : (
//         <Text style={styles.comment}>Không có nội dung đánh giá.</Text>
//       )}
//       <Text style={styles.date}>
//         🕓 {new Date(item.NgayTao).toLocaleString()}
//       </Text>

//       {/* ✅ Phản hồi từ admin */}
//       {item.PhanHoiNoiDung ? (
//         <View style={styles.replyBox}>
//           <Text style={styles.replyTitle}>💬 Phản hồi từ Admin:</Text>
//           <Text style={styles.replyText}>{item.PhanHoiNoiDung}</Text>
//           {item.NgayPhanHoi && (
//             <Text style={styles.replyDate}>
//               {new Date(item.NgayPhanHoi).toLocaleString()}
//             </Text>
//           )}
//         </View>
//       ) : (
//         <Text style={styles.noReply}>⏳ Chưa có phản hồi từ Admin</Text>
//       )}
//     </View>
//   );

//   return (
//     <FlatList
//       data={reviews}
//       renderItem={renderItem}
//       keyExtractor={(item) => item.DanhGiaID.toString()}
//       contentContainerStyle={{ padding: 10 }}
//       ListEmptyComponent={
//         <Text style={{ textAlign: "center", marginTop: 30 }}>
//           Hiện tại bạn chưa có đánh giá nào
//         </Text>
//       }
//     />
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "#fff",
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 12,
//     elevation: 2,
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   image: {
//     width: 70,
//     height: 70,
//     borderRadius: 6,
//   },
//   productName: { fontSize: 16, fontWeight: "bold" },
//   price: { fontSize: 13, color: "#666" },
//   star: { color: "#FFD700", marginTop: 4 },
//   comment: { marginTop: 4, fontSize: 14 },
//   date: { color: "#888", fontSize: 12, marginTop: 4 },
//   replyBox: {
//     backgroundColor: "#f0f9ff",
//     borderRadius: 8,
//     padding: 10,
//     marginTop: 10,
//   },
//   replyTitle: { color: "#007bff", fontWeight: "bold" },
//   replyText: { marginTop: 5, fontSize: 14 },
//   replyDate: { marginTop: 4, fontSize: 11, color: "#999" },
//   noReply: { marginTop: 10, fontSize: 13, color: "#777", fontStyle: "italic" },
// });
