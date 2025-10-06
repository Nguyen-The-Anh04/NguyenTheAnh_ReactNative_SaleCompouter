import Constants from "expo-constants";
import { Platform } from "react-native";

// Lấy IP của máy khi chạy trên thiết bị thật (Expo Go)
const debuggerHost =
  Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost || "";

const host =
  Platform.OS === "web"
    ? "localhost"
    : debuggerHost.split(":")[0] || "localhost";

// 👉 Đây là API chính bạn dùng
export const API_BASE_URL = `http://${host}:4000`; // thanh toán momo
export const API_ORDER_URL = `http://${host}:3000`; // thanh toán cod
// 👉 Thêm hẳn biến để load ảnh
export const IMAGE_BASE_URL = `http://${host}:3000`; 