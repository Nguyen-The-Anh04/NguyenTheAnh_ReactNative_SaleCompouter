// components/BannerSlider.tsx (phiên bản rút gọn)
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');

const banners = [
  require('../assets/img/SLIDE/Slide 1.jpg'),
  require('../assets/img/SLIDE/Slide 2.jpg'),
  require('../assets/img/SLIDE/Slide 3.jpg'),
  require('../assets/img/SLIDE/Slide 4.jpg'),
  require('../assets/img/SLIDE/Slide 5.jpg'),
];

export default function BannerSlider() {
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const autoScroll = setInterval(() => {
      const nextIndex = (currentIndex + 1) % banners.length;
      // scroll theo một khoảng đủ để hiển thị banner tiếp theo
      scrollRef.current?.scrollTo({ x: nextIndex * 500, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(autoScroll);
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        contentContainerStyle={styles.scrollContent}
      >
        {banners.map((image, index) => (
          <Image key={index} source={image} style={styles.banner} resizeMode="cover" />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 0, // sát header nếu bạn muốn
    marginHorizontal: 10,
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
  },
  scrollContent: {
    alignItems: 'center',
  },
  banner: {
    width: 1000,       // cố định 500px
    height: 300,        // hoặc 200 để khớp với container height
    borderRadius: 5,
  },
});