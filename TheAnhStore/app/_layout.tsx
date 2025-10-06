// app/_layout.tsx
import { Stack } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ đúng package
import Header from "../components/Header";
import { CartProvider } from "../context/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
        {/* Header cố định */}
        <Header />

        {/* Nội dung page */}
        <View style={styles.content}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </SafeAreaView>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 10,
    backgroundColor: "white",
  },
  content: {
    flex: 1,
    marginTop: 20, // 👈 giữ chỗ cho Header
  },
});
