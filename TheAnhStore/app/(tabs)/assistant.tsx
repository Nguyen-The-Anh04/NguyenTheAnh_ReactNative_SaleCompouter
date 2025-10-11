import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
};

export default function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Xin chào! Mình là trợ lý TheAnhStore 🤖. Bạn cần mình giúp gì hôm nay?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");

  // ✅ Trả lời theo nội dung người dùng hỏi
  const getBotReply = (question: string) => {
    const lower = question.toLowerCase();

    if (lower.includes("mua laptop") || lower.includes("có laptop")) {
      return "Dạ có ạ! Hiện bên mình có nhiều dòng laptop: Dell, Asus, HP, MacBook... Bạn muốn tìm loại nào ạ?";
    } else if (
      lower.includes("học sinh") ||
      lower.includes("sinh viên") ||
      lower.includes("học tập")
    ) {
      return "Các mẫu laptop phù hợp cho sinh viên gồm: 💻 Dell Inspiron 3520, Asus Vivobook 15, MacBook Air M1. Giá từ 12–22 triệu tuỳ cấu hình.";
    } else if (lower.includes("giá") || lower.includes("bao nhiêu")) {
      return "Dạ đây ạ:\n• Dell Inspiron 3520: ~12.490.000đ\n• Asus Vivobook 15: ~14.290.000đ\n• MacBook Air M1: ~21.990.000đ";
    } else if (lower.includes("cấu hình") || lower.includes("tốt nhất")) {
      return "Tuỳ nhu cầu ạ 😄\n- Văn phòng/học tập: i5, RAM 8GB, SSD 512GB là ổn.\n- Đồ hoạ/game: i7, RTX 3050, RAM 16GB trở lên.";
    } else if (
      lower.includes("cảm ơn") ||
      lower.includes("thanks") ||
      lower.includes("ok")
    ) {
      return "Dạ, cảm ơn bạn ❤️ Nếu cần hỗ trợ thêm, mình luôn sẵn sàng!";
    }

    return "Mình chưa rõ câu hỏi của bạn 🤔. Bạn có thể hỏi lại chi tiết hơn được không ạ?";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMsg]);
    const reply = getBotReply(input);
    setInput("");

    // Trả lời sau 0.8s
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: reply,
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.sender === "user" ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.sender === "user" ? styles.userText : styles.botText,
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputContainer}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Nhập tin nhắn..."
          style={styles.input}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Text style={{ color: "#fff", fontWeight: "600" }}>Gửi</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },

  messageBubble: {
    marginVertical: 6,
    padding: 10,
    borderRadius: 10,
    maxWidth: "80%",
  },
  userBubble: {
    backgroundColor: "#0084ff",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  botBubble: {
    backgroundColor: "#e5e5ea",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  messageText: { fontSize: 16, lineHeight: 22 },
  userText: { color: "#fff" },
  botText: { color: "#000" },

  inputContainer: {
    flexDirection: "row",
    padding: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendButton: {
    backgroundColor: "#0084ff",
    borderRadius: 20,
    paddingHorizontal: 16,
    justifyContent: "center",
    marginLeft: 8,
  },
});
