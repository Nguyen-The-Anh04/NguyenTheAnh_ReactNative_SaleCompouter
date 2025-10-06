import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";

const categories = [
{id: "all",
    name: "Tất cả",
    image: "http://localhost:3000/img/danhmuc/all.png"
  }, {id: "pc",
    name: "PC",
    image: "http://localhost:3000/img/danhmuc/pc.png"
  },
  {
    id: "laptop",
    name: "Laptop",
    image: "http://localhost:3000/img/danhmuc/laptop.png"
  },
  {
    id: "mouse",
    name: "Chuột",
    image: "http://localhost:3000/img/danhmuc/mouse.png"
  },
  {
    id: "keyboard",
    name: "Bàn phím",
    image: "http://localhost:3000/img/danhmuc/keyboard.png"
  },
  {
    id: "headphone",
    name: "Tai nghe",
    image: "http://localhost:3000/img/danhmuc/headphone.png"
  },
  { id: "gaming", name: "Gaming Gear", image: "https://picsum.photos/100?random=7" },
  { id: "ssd", name: "Ổ cứng SSD", image: "https://picsum.photos/100?random=8" },
  { id: "hdd", name: "HDD", image: "https://picsum.photos/100?random=9" },
  { id: "monitor", name: "Màn hình", image: "https://picsum.photos/100?random=10" },
];

type Props = {
  onCategoryPress: (id: string) => void;
};

export default function CategoryList({ onCategoryPress }: Props) {
  const [selected, setSelected] = useState("all");

  const handlePress = (id: string) => {
    setSelected(id);
    if (id === "all") {
      router.push("/category"); // ✅ chuyển tab "Danh mục"
    } else {
      onCategoryPress(id); // ✅ gọi từ HomeScreen
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryItem}
            onPress={() => handlePress(cat.id)}
          >
            <Image
              source={{ uri: cat.image }}
              style={[
                styles.categoryImage,
                selected === cat.id && styles.categoryImageSelected,
              ]}
            />
            <Text
              style={[
                styles.categoryText,
                selected === cat.id && styles.categoryTextSelected,
              ]}
              numberOfLines={1}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  categoryItem: {
    alignItems: "center",
    width: 80,
    margin: 10,
  },
  categoryImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#ccc",
    marginBottom: 6,
  },
  categoryImageSelected: {
    borderColor: "#2196F3",
  },
  categoryText: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
  },
  categoryTextSelected: {
    color: "#2196F3",
    fontWeight: "bold",
  },
});
