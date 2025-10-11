// components/BannerSlider.tsx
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
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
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
      >
        {banners.map((image, index) => (
          <Image key={index} source={image} style={styles.banner} resizeMode="cover" />
        ))}
      </ScrollView>

      <View style={styles.indicatorContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              currentIndex === index && styles.activeIndicator,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    height: 180,
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  banner: {
    width: width,
    height: 180,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#007AFF',
  },
});
