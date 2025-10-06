import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import BannerSlider from '../../components/BannerSlider';
import CategoryList from '../../components/CategoryList';
import ProductSlider from '../../components/ProductSlider';
import localProducts from '../../data/products'; // ← Dữ liệu tĩnh
import { API_BASE, fetchProducts } from '../../utils/api';

type Product = {
  id: number;
  name: string;
  price: number;
  image: any;
  category: string;
};

export default function HomeScreen() {
  const [apiProducts, setApiProducts] = useState<Product[]>([]);

  const scrollRef = useRef<ScrollView>(null);
  const pcRef = useRef<View>(null);
const laptopRef = useRef<View>(null);

  useEffect(() => {
    fetchProducts().then((data) => {
      const mapped = data.map((item: any) => ({
        id: item.MaSanPham,
        name: item.TenSanPham,
        price: parseFloat(item.Gia),
        image: {
          uri: `${API_BASE}/${item.HinhAnh.replace(/^\/+/, '')}`
        },
        category:
          item.MaLoaiHang === 1 ? 'PC' :
          item.MaLoaiHang === 2 ? 'Laptop' :
          item.MaLoaiHang === 3 ? 'Tai nghe' :
          item.MaLoaiHang === 4 ? 'Laptop' :
          item.MaLoaiHang === 5 ? 'PC' :
          'Khác',
      }));
      setApiProducts(mapped);
    });
  }, []);

 const handleCategoryPress = (id: string) => {
  if (id === 'pc') {
    pcRef.current?.measureLayout(
      scrollRef.current?.getInnerViewNode(),
      (x, y) => {
        scrollRef.current?.scrollTo({ y, animated: true });
      }
    );
  } else if (id === 'laptop') {
    laptopRef.current?.measureLayout(
      scrollRef.current?.getInnerViewNode(),
      (x, y) => {
        scrollRef.current?.scrollTo({ y, animated: true });
      }
    );
  }
};


  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: '#fff' }}
    >
      <BannerSlider />
      <CategoryList onCategoryPress={handleCategoryPress} />

      {/* 🔄 Dữ liệu từ API */}
      <View ref={pcRef}>
  <ProductSlider
    title="PC full HD"
    products={apiProducts.filter((p) => p.category === 'PC')}
  />
</View>

<View ref={laptopRef}>
  <ProductSlider
    title="Laptop"
    products={apiProducts.filter((p) => p.category === 'Laptop')}
  />
</View>

      

      {/* 📦 Dữ liệu tĩnh từ file local */}
      <ProductSlider
        title="Tai nghe"
        products={localProducts.filter((p) => p.category === 'Tai nghe')}
      />
      <ProductSlider
        title="Chuột"
        products={localProducts.filter((p) => p.category === 'Chuột')}
      />
      <ProductSlider
        title="Bàn phím"
        products={localProducts.filter((p) => p.category === 'Bàn phím')}
      />
    </ScrollView>
  );
}
