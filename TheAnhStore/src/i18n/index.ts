import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

import vi from "./locales/vi.json";
import en from "./locales/en.json";

const LANGUAGE_KEY = "APP_LANGUAGE";

const resources = { vi: { translation: vi }, en: { translation: en } };

i18n.use(initReactI18next).init({
  resources,
  lng: "vi",
  fallbackLng: "vi",
  interpolation: { escapeValue: false },
});

// Load ngôn ngữ đã lưu
export const loadAppLanguage = async () => {
  const lang = await AsyncStorage.getItem(LANGUAGE_KEY);
  if (lang) await i18n.changeLanguage(lang);
};

// Đổi ngôn ngữ và lưu vào AsyncStorage
export const setAppLanguage = async (lang: "vi" | "en") => {
  await i18n.changeLanguage(lang);
  await AsyncStorage.setItem(LANGUAGE_KEY, lang);
};

export default i18n;
