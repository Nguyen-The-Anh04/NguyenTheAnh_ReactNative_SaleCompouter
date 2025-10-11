import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  image: any;
};

type Props = {
  products: Product[];
};

// 🕒 Hàm tính thời gian đếm ngược (đến 12h hoặc 20h hôm nay)
function getNextFlashSaleTime(): number {
  const now = new Date();
  const currentHour = now.getHours();
  let target = new Date();

  if (currentHour < 12) {
    target.setHours(12, 0, 0, 0);
  } else if (currentHour < 20) {
    target.setHours(20, 0, 0, 0);
  } else {
    // Nếu đã qua 20h thì đếm tới 12h ngày mai
    target.setDate(target.getDate() + 1);
    target.setHours(12, 0, 0, 0);
  }

  return target.getTime();
}

function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export default function FlashSaleSection({ products }: Props) {
  const [timeLeft, setTimeLeft] = useState<number>(getNextFlashSaleTime() - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = getNextFlashSaleTime() - Date.now();
      setTimeLeft(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {/* Tiêu đề FLASH SALE */}
      <Text style={styles.title}>
        ⚡ FLASH SALE - Deal sốc mỗi ngày lúc 12h & 20h! ⚡
      </Text>

      {/* Đồng hồ đếm ngược */}
      <Text style={styles.timer}>⏰ Còn lại: {formatTime(timeLeft)}</Text>

      {/* Danh sách sản phẩm ngang */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {products.slice(0, 8).map((item) => (
          <View key={item.id} style={styles.productBox}>
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price.toLocaleString()}₫</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#05b0f3ff',
    paddingVertical: 12,
    paddingHorizontal: 16, // ✅ Giảm từ 80 xuống 16
    marginHorizontal: 12,
    borderRadius: 8, // ✅ Bo nhẹ để mềm mại hơn
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff', // ✅ Trắng nổi bật trên nền xanh
    textAlign: 'center',
    marginBottom: 6,
  },
  timer: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  productBox: {
    width: 120,
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 6,
    textAlign: 'center',
    color: '#333',
  },
  price: {
    color: '#E53935',
    fontWeight: 'bold',
    marginTop: 4,
    fontSize: 13,
  },
});
