// import React from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   Dimensions,
//   StyleSheet,
// } from "react-native";
// import { PieChart, BarChart } from "react-native-chart-kit";

// const screenWidth = Dimensions.get("window").width;

// export default function ChartScreen() {
//   const productRevenueData = [
//     {
//       name: "Laptop Acer A515",
//       revenue: 12000000,
//       color: "#FFD700", // vàng
//       code: "373737",
//     },
//     {
//       name: "Màn hình LG 24 inch",
//       revenue: 7000000,
//       color: "#36A2EB", // xanh
//       code: "M1242",
//     },
//     {
//       name: "Chuột Logitech G102",
//       revenue: 3000000,
//       color: "#FF6384", // đỏ hồng
//       code: "CHUOT001",
//     },
//   ];

//   const pieData = productRevenueData.map((item) => ({
//     name: item.name,
//     revenue: item.revenue,
//     color: item.color,
//     legendFontColor: "#333",
//     legendFontSize: 14,
//   }));

//   const monthlyRevenue = {
//     labels: ["T1", "T2", "T3", "T4", "T5", "T6"],
//     datasets: [
//       {
//         data: [15000000, 22000000, 18000000, 25000000, 32000000, 28000000],
//       },
//     ],
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>📊 Thống kê doanh thu</Text>

//       {/* Pie Chart */}
//       <Text style={styles.subtitle}>Doanh thu theo sản phẩm</Text>
//       <PieChart
//         data={pieData}
//         width={screenWidth - 20}
//         height={220}
//         chartConfig={chartConfig}
//         accessor="revenue"
//         backgroundColor="transparent"
//         paddingLeft="10"
//         absolute
//       />

//       {/* 👇 LEGEND THỦ CÔNG */}
//       <View style={styles.legendContainer}>
//         {productRevenueData.map((item) => (
//           <View key={item.code} style={styles.legendRow}>
//             <View
//               style={[styles.legendColor, { backgroundColor: item.color }]}
//             />
//             <Text style={styles.legendText}>
//               [{item.code}] {item.name} – {item.revenue.toLocaleString()}₫
//             </Text>
//           </View>
//         ))}
//       </View>

//       {/* Bar Chart */}
//       <Text style={styles.subtitle}>Doanh thu theo tháng</Text>
//       <BarChart
//         data={monthlyRevenue}
//         width={screenWidth - 20}
//         height={250}
//         yAxisLabel="₫"
//         yAxisSuffix=""
//         chartConfig={chartConfig}
//         verticalLabelRotation={0}
//         fromZero
//         showBarTops
//         style={{ borderRadius: 10 }}
//       />
//     </ScrollView>
//   );
// }

// const chartConfig = {
//   backgroundGradientFrom: "#fff",
//   backgroundGradientTo: "#fff",
//   color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
//   labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//   barPercentage: 0.6,
//   useShadowColorFromDataset: false,
//   decimalPlaces: 0,
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10, backgroundColor: "#fff" },
//   title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
//   subtitle: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 10 },

//   legendContainer: {
//     marginTop: 10,
//     paddingHorizontal: 10,
//   },
//   legendRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 6,
//   },
//   legendColor: {
//     width: 18,
//     height: 18,
//     borderRadius: 4,
//     marginRight: 8,
//     borderWidth: 1,
//     borderColor: "#ccc",
//   },
//   legendText: {
//     fontSize: 14,
//     color: "#333",
//   },
// });
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { PieChart, BarChart } from "react-native-chart-kit";
import { API_ORDER_URL } from "../../utils/config";

const screenWidth = Dimensions.get("window").width;

type ProductRevenue = {
  MaSanPham: number;
  TenSanPham: string;
  DoanhThu: number;
  color: string;
};

export default function ChartScreen() {
  const [loading, setLoading] = useState(true);
  const [productRevenueData, setProductRevenueData] = useState<ProductRevenue[]>([]);
  const [monthlyRevenue, setMonthlyRevenue] = useState({
    labels: [] as string[],
    datasets: [{ data: [] as number[] }],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 📊 Thống kê sản phẩm bán chạy
        const res1 = await fetch(`${API_ORDER_URL}/api/thongke/sanpham-banchay`);
        const data1 = await res1.json();

        const colors = ["#FFD700", "#36A2EB", "#FF6384", "#4CAF50", "#FF9800"];
        const formatted = data1.map((item: any, index: number) => ({
          MaSanPham: item.MaSanPham,
          TenSanPham: item.TenSanPham,
          DoanhThu: item.DoanhThu,
          color: colors[index % colors.length],
        }));
        setProductRevenueData(formatted);

        // 📊 Thống kê doanh thu theo tháng
        const year = new Date().getFullYear();
        const res2 = await fetch(`${API_ORDER_URL}/api/thongke/doanhthu-thang?year=${year}`);
        const data2 = await res2.json();

        setMonthlyRevenue({
          labels: data2.map((item: any) => `T${item.Thang}`),
          datasets: [{ data: data2.map((item: any) => item.DoanhThu) }],
        });
      } catch (err) {
        console.error("❌ Lỗi lấy dữ liệu thống kê:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text>⏳ Đang tải dữ liệu...</Text>
      </View>
    );
  }

  const pieData = productRevenueData.map((item) => ({
    name: item.TenSanPham,
    revenue: item.DoanhThu,
    color: item.color,
    legendFontColor: "#333",
    legendFontSize: 14,
  }));

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📊 Thống kê doanh thu</Text>

      {/* Pie Chart */}
      <Text style={styles.subtitle}>Doanh thu theo sản phẩm</Text>
      {pieData.length > 0 ? (
        <PieChart
          data={pieData}
          width={screenWidth - 20}
          height={220}
          chartConfig={chartConfig}
          accessor="revenue"
          backgroundColor="transparent"
          paddingLeft="10"
          absolute
        />
      ) : (
        <Text>Không có dữ liệu sản phẩm bán chạy</Text>
      )}

      {/* Legend */}
      <View style={styles.legendContainer}>
        {productRevenueData.map((item) => (
          <View key={item.MaSanPham} style={styles.legendRow}>
            <View
              style={[styles.legendColor, { backgroundColor: item.color }]}
            />
            <Text style={styles.legendText}>
              [{item.MaSanPham}] {item.TenSanPham} –{" "}
              {item.DoanhThu.toLocaleString()}₫
            </Text>
          </View>
        ))}
      </View>

      {/* Bar Chart */}
      <Text style={styles.subtitle}>Doanh thu theo tháng</Text>
      {monthlyRevenue.labels.length > 0 ? (
        <BarChart
          data={monthlyRevenue}
          width={screenWidth - 20}
          height={250}
          yAxisLabel=""
          yAxisSuffix="₫"
          chartConfig={chartConfig}
          verticalLabelRotation={0}
          fromZero
          showBarTops
          style={{ borderRadius: 10 }}
        />
      ) : (
        <Text>Không có dữ liệu doanh thu tháng</Text>
      )}
    </ScrollView>
  );
}

const chartConfig = {
  backgroundGradientFrom: "#fff",
  backgroundGradientTo: "#fff",
  color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  barPercentage: 0.6,
  useShadowColorFromDataset: false,
  decimalPlaces: 0,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 10 },

  legendContainer: { marginTop: 10, paddingHorizontal: 10 },
  legendRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  legendColor: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  legendText: { fontSize: 14, color: "#333" },
});
