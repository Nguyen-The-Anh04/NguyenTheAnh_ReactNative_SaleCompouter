import Constants from "expo-constants";
import { Platform } from "react-native";

// 👇 Cập nhật IP LAN của máy bạn tại đây: nếu dùng mạng trường hay máy khác thì đổi lại IPV4
const LOCAL_IP = "172.20.10.2";

const debuggerHost =
  Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost || "";

const host =
  Platform.OS === "web"
    ? "localhost"
    : debuggerHost.split(":")[0] || LOCAL_IP;

// ✅ Dùng chung PORT 3000
export const API_BASE_URL = `http://${host}:3000`;
export const API_ORDER_URL = `http://${host}:4000`;
export const IMAGE_BASE_URL = `http://${host}:3000`;

// import Constants from "expo-constants";
// import { Platform } from "react-native";

// // 👇 DÙNG IP ĐÚNG CỦA MÁY
// const LOCAL_IP = "172.20.10.2"; // Cập nhật IP mới khi đổi mạng

// export const API_BASE_URL =
//   Platform.OS === "web"
//     ? "http://localhost:4000"
//     : `http://${LOCAL_IP}:4000`;

// export const API_ORDER_URL =
//   Platform.OS === "web"
//     ? "http://localhost:3000"
//     : `http://${LOCAL_IP}:3000`;

// export const IMAGE_BASE_URL =
//   Platform.OS === "web"
//     ? "http://localhost:3000"
//     : `http://${LOCAL_IP}:3000`;
