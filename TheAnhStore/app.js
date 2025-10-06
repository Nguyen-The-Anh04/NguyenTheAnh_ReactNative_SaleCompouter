import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Slot } from "expo-router";
import { loadAppLanguage } from "./src/i18n";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      await loadAppLanguage();
      setLoading(false);
    })();
  }, []);

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );

  return <Slot />;
}
