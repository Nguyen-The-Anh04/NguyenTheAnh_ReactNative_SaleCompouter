import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import GoBackHeader from '../../components/GoBackHeader';


export default function UserScreen() {
  const router = useRouter();
  const { t } = useTranslation();  // 👈 lấy hàm dịch

  return (
    <ScrollView style={styles.container}>
      <GoBackHeader title="" backTo="/index" />

      <TouchableOpacity style={styles.header} onPress={() => router.push('/auth/login')}>
        <Text style={styles.headerText}>{t("login_register")}</Text>
      </TouchableOpacity>

      <Option label={t("my_orders")} route="/product/orders" />
      <Option label={t("my_reviews")} route="/product/reviews" />
      <Option label={t("change_language")} route="/product/language" />
      <Option label={t("support")} route="/support" />
      <Option label={t("policy")} route="/product/policy" />
    </ScrollView>
  );
}

function Option({ label, route }: { label: string; route: string }) {
  const router = useRouter();

  return (
    <TouchableOpacity style={styles.option} onPress={() => router.push(route as any)}>
      <View style={styles.optionRow}>
        <Text style={styles.optionText}>{label}</Text>
        <Text style={styles.icon}>›</Text>
      </View>
    </TouchableOpacity>
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#62b3ffff',
    padding: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  option: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
  },
  icon: {
    fontSize: 20,
    color: '#888',
  },
});
