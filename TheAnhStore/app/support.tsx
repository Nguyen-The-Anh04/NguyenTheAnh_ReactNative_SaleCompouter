import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

export default function SupportScreen() {
  const { t } = useTranslation();

  const handleCall = () => Linking.openURL("tel:19001234");
  const handleEmail = () => Linking.openURL("mailto:support@theanhstore.com");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("Dịch vụ hỗ trợ")}</Text>
      <Text style={styles.subtitle}>{t("Hỗ trợ khách hàng")}</Text>

      {/* Hotline Card */}
      <TouchableOpacity style={styles.card} onPress={handleCall}>
        <Ionicons name="call-outline" size={28} color="#2196F3" />
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{t("hotline")}</Text>
          <Text style={styles.cardText}>0987 098 878</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#999" />
      </TouchableOpacity>

      {/* Email Card */}
      <TouchableOpacity style={styles.card} onPress={handleEmail}>
        <Ionicons name="mail-outline" size={28} color="#2196F3" />
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{t("email")}</Text>
          <Text style={styles.cardText}>hello@theanhstore.com</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#999" />
      </TouchableOpacity>

      {/* Working Hours Card */}
      <View style={styles.card}>
        <Ionicons name="time-outline" size={28} color="#2196F3" />
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{t("Giờ làm việc")}</Text>
          <Text style={styles.cardText}>{t("Từ thứ 2 - thứ 7 hàng tuần")}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  cardContent: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 2 },
  cardText: { fontSize: 14, color: "#555" },
});
