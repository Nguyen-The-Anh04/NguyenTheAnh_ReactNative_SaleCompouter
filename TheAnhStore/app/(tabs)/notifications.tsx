import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router"; // hook mới

import { API_BASE_URL } from "../../utils/config"; // file bạn khai báo host tự động

interface Notification {
  Id: number;
  UserId: number;
  Type: string;
  Title: string;
  Content: string;
  IsRead: boolean;
  CreatedAt: string;
}

export default function Notifications() {
  const params = useLocalSearchParams<{ userId?: string }>();
  const userId = params.userId ? parseInt(params.userId, 10) : 1;

  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/notifications/${userId}`);
      const data: Notification[] = await res.json();
      setNotifications(data);
    } catch (err) {
      console.log(err);
    }
  };

  const markRead = async (id: number) => {
    try {
      await fetch(`${API_BASE_URL}/api/notifications/read`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId: id }),
      });
      fetchNotifications(); // reload notifications
    } catch (err) {
      console.log(err);
    }
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <View style={[styles.item, !item.IsRead && styles.unread]}>
      <Text style={styles.title}>{item.Title}</Text>
      <Text>{item.Content}</Text>
      {!item.IsRead && <Button title="Đã đọc" onPress={() => markRead(item.Id)} />}
    </View>
  );

  const unreadCount = notifications.filter((n) => !n.IsRead).length;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Thông báo ({unreadCount} chưa đọc)</Text>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.Id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  item: { borderBottomWidth: 1, borderColor: "#ccc", padding: 10 },
  unread: { backgroundColor: "#eef" },
  title: { fontWeight: "bold", fontSize: 16 },
});
