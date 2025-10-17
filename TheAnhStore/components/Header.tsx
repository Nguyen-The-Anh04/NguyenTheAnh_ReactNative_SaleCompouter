// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import {
//   Image,
//   Platform,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { useCart } from '../context/CartContext'; // đảm bảo đúng đường dẫn

// export default function Header() {
//   const { cart } = useCart(); // Hook phải đặt trong component
//   const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
//   const router = useRouter();

//   const [keyword, setKeyword] = useState(""); // state lưu từ khóa tìm kiếm

//   const handleSearch = () => {
//   if (!keyword.trim()) return;
//   router.push(`/search?keyword=${encodeURIComponent(keyword)}`);
//   setKeyword(""); // reset nếu muốn
// };


//   return (
//     <View style={styles.container}>
//       {/* 🛍️ Logo bên trái */}
//       <TouchableOpacity onPress={() => router.push('/')}>
//         <Image
//           source={require('../assets/img/logo2.png')} // chắc chắn file này tồn tại
//           style={styles.logo}
//           resizeMode="contain"
//         />
//       </TouchableOpacity>

//       {/* 🔍 Thanh tìm kiếm */}
//       <View style={styles.searchBox}>
//         <Ionicons name="search" size={20} color="#" style={{ marginRight: 6 }} />
//         <TextInput
//   style={[
//     styles.input,
//     Platform.OS === 'web' && {
//       outline: 'none' as any,  // 👈 an toàn hơn, đúng CSS
//     },
//   ]}
//   placeholder="Tìm kiếm sản phẩm..."
//   placeholderTextColor="#888"
//   underlineColorAndroid="transparent"
//   value={keyword}
//   onChangeText={setKeyword}
//   onSubmitEditing={handleSearch}
//   returnKeyType="search"
// />


//       </View>

//       {/* 🛒 Giỏ hàng */}
//       <TouchableOpacity style={styles.icon} onPress={() => router.push('/cart')}>
//         <Ionicons name="cart-outline" size={24} color="#fff" />
//         {totalQuantity > 0 && (
//           <View style={styles.badge}>
//             <Text style={styles.badgeText}>{totalQuantity}</Text>
//           </View>
//         )}
//       </TouchableOpacity>

//       {/* 👤 Tài khoản */}
//       <TouchableOpacity style={styles.icon}>
//         <Ionicons name="person-circle-outline" size={26} color="#fff" />
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#2196F3',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//   },
//   logo: {
//     width: 56,
//     height: 56,
//     marginRight: 8,
//   },
//   searchBox: {
//   flex: 1,
//   flexDirection: 'row',
//   backgroundColor: '#fff',
//   borderRadius: 8,
//   paddingHorizontal: 10,
//   alignItems: 'center',
//   borderWidth: 0,
// },

//  input: {
//   flex: 1,
//   color: '#000',
//   paddingVertical: 6,
// },

//   icon: {
//     marginLeft: 10,
//   },
//   badge: {
//     position: 'absolute',
//     top: -2,
//     right: -6,
//     backgroundColor: 'red',
//     borderRadius: 10,
//     minWidth: 16,
//     height: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 4,
//   },
//   badgeText: {
//     color: 'white',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
// });

/////////////////////////////////////////////////////////
//BNAR 2 CÓ ICON DFDAAYF ĐỦ
// import { Ionicons } from '@expo/vector-icons';
// import { useRouter, usePathname } from 'expo-router';
// import React, { useState } from 'react';
// import {
//   Image,
//   Platform,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { useCart } from '../context/CartContext';

// export default function Header() {
//   const pathname = usePathname();       // path hiện tại
//   const router = useRouter();
//   const { cart } = useCart();           // hook luôn gọi đầu
//   const [keyword, setKeyword] = useState("");

//   const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

//   // Chỉ hiển thị ở những màn hình này
//   const showHeaderOn = ['/', '/category', '/cart', '/notifications','/user'];
//   const shouldShow = showHeaderOn.includes(pathname);

//   const handleSearch = () => {
//     if (!keyword.trim()) return;
//     router.push(`/search?keyword=${encodeURIComponent(keyword)}`);
//     setKeyword("");
//   };

//   if (!shouldShow) return null; // render UI thôi, hook không bị ảnh hưởng

//   return (
//     <View style={styles.container}>
//       {/* Logo */}
//       <TouchableOpacity onPress={() => router.push('/')}>
//         <Image
//           source={require('../assets/img/logo2.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />
//       </TouchableOpacity>

//       {/* Search */}
//       <View style={styles.searchBox}>
//         <Ionicons name="search" size={20} color="#" style={{ marginRight: 6 }} />
//         <TextInput
//           style={[
//             styles.input,
//             Platform.OS === 'web' && { outline: 'none' as any },
//           ]}
//           placeholder="Tìm kiếm sản phẩm..."
//           placeholderTextColor="#888"
//           underlineColorAndroid="transparent"
//           value={keyword}
//           onChangeText={setKeyword}
//           onSubmitEditing={handleSearch}
//           returnKeyType="search"
//         />
//       </View>

//       {/* Cart */}
//       <TouchableOpacity style={styles.icon} onPress={() => router.push('/cart')}>
//         <Ionicons name="cart-outline" size={24} color="#fff" />
//         {totalQuantity > 0 && (
//           <View style={styles.badge}>
//             <Text style={styles.badgeText}>{totalQuantity}</Text>
//           </View>
//         )}
//       </TouchableOpacity>

//       {/* Account */}
//       <TouchableOpacity style={styles.icon} onPress={() => router.push('./account')}>
//         <Ionicons name="person-circle-outline" size={26} color="#fff" />
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#2196F3',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//   },
//   logo: { width: 56, height: 56, marginRight: 8 },
//   searchBox: {
//     flex: 1,
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     alignItems: 'center',
//     borderWidth: 0,
//   },
//   input: { flex: 1, color: '#000', paddingVertical: 6 },
//   icon: { marginLeft: 10 },
//   badge: {
//     position: 'absolute',
//     top: -2,
//     right: -6,
//     backgroundColor: 'red',
//     borderRadius: 10,
//     minWidth: 16,
//     height: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 4,
//   },
//   badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
// });


// Thêm import cần thiết
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../context/CartContext';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart } = useCart();
  const [keyword, setKeyword] = useState("");

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showHeaderOn = ['/', '/category', '/cart', '/notifications','/user'];
  const shouldShow = showHeaderOn.includes(pathname);

  const handleSearch = () => {
    if (!keyword.trim()) return;
    router.push(`/search?keyword=${encodeURIComponent(keyword)}`);
    setKeyword("");
  };

  if (!shouldShow) return null;

  return (
    <View style={styles.container}>
      {/* Logo */}
      <TouchableOpacity onPress={() => router.push('/')}>
        <Image
          source={require('../assets/img/logo2.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* Search Box */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#" style={{ marginRight: 6 }} />
        <TextInput
          style={[styles.input, Platform.OS === 'web' && { outline: 'none' as any }]}
          placeholder="Tìm kiếm sản phẩm..."
          placeholderTextColor="#888"
          underlineColorAndroid="transparent"
          value={keyword}
          onChangeText={setKeyword}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {/* 🌟 Icon Micro Voice */}
        <TouchableOpacity onPress={() => router.push('/search')}>
          <Ionicons name="mic" size={22} color="#007bff" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>

      {/* Cart */}
      <TouchableOpacity style={styles.icon} onPress={() => router.push('/cart')}>
        <Ionicons name="cart-outline" size={24} color="#fff" />
        {totalQuantity > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{totalQuantity}</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Account */}
      <TouchableOpacity style={styles.icon} onPress={() => router.push('./account')}>
        <Ionicons name="person-circle-outline" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  logo: { width: 56, height: 56, marginRight: 8 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 0,
  },
  input: { flex: 1, color: '#000', paddingVertical: 6 },
  icon: { marginLeft: 10 },
  badge: {
    position: 'absolute',
    top: -2,
    right: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
});
