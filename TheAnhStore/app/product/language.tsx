import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { setAppLanguage } from "../../src/i18n"; 

export default function LanguageScreen() {
  const { t, i18n } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("change_language")}</Text>

      <TouchableOpacity
        style={styles.option}
        onPress={() => setAppLanguage("vi")}
      >
        <Text>🇻🇳 Tiếng Việt {i18n.language === "vi" ? "✔️" : ""}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => setAppLanguage("en")}
      >
        <Text>🇺🇸 English {i18n.language === "en" ? "✔️" : ""}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  option: { padding: 15, borderBottomWidth: 1, borderColor: "#eee" },
});
