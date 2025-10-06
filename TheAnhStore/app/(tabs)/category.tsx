//hiển thị theo danh mục
import { StyleSheet, View } from "react-native";
import CategoryFilter from "../../components/CategoryFilter";

export default function CategoriesScreen() {
  return (
    <View style={styles.container}>
      <CategoryFilter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
});
