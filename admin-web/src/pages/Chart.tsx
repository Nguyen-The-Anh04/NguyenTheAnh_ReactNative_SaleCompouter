import { useEffect, useState } from "react";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
} from "chart.js";

// Đăng ký Chart.js
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title
);

type ProductRevenue = {
  MaSanPham: number;
  TenSanPham: string;
  DoanhThu: number;
  color: string;
};

type DailyRevenue = {
  Ngay: string;
  DoanhThu: number;
};

export default function ChartPage() {
  const [loading, setLoading] = useState(true);
  const [productRevenueData, setProductRevenueData] = useState<ProductRevenue[]>([]);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number[]>([]);
  const [monthlyLabels, setMonthlyLabels] = useState<string[]>([]);
  const [dailyRevenue, setDailyRevenue] = useState<DailyRevenue[]>([]);
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 📊 Sản phẩm bán chạy
        const res1 = await fetch("http://localhost:3000/api/thongke/sanpham-banchay");
        const data1 = await res1.json();
        const colors = ["#FFD700", "#36A2EB", "#FF6384", "#4CAF50", "#FF9800"];
        const formatted = data1.map((item: any, index: number) => ({
          MaSanPham: item.MaSanPham,
          TenSanPham: item.TenSanPham,
          DoanhThu: item.DoanhThu,
          color: colors[index % colors.length],
        }));
        setProductRevenueData(formatted);

        // 📊 Doanh thu theo tháng
        const year = new Date().getFullYear();
        const res2 = await fetch(`http://localhost:3000/api/thongke/doanhthu-thang?year=${year}`);
        const data2 = await res2.json();
        setMonthlyLabels(data2.map((item: any) => `T${item.Thang}`));
        setMonthlyRevenue(data2.map((item: any) => item.DoanhThu));

        // 📊 Doanh thu theo ngày (ngày mặc định selectedDate)
        const res3 = await fetch(`http://localhost:3000/api/thongke/doanhthu-ngay?date=${selectedDate}`);
        const data3 = await res3.json();
        setDailyRevenue(data3.map((item: any) => ({ Ngay: item.Ngay, DoanhThu: item.DoanhThu })));
      } catch (err) {
        console.error("❌ Lỗi lấy dữ liệu thống kê:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedDate]);

  if (loading) return <p style={{ padding: 20 }}>⏳ Đang tải dữ liệu...</p>;

  // Pie chart: Sản phẩm bán chạy
  const pieChartData = {
    labels: productRevenueData.map((item) => item.TenSanPham),
    datasets: [
      {
        label: "Doanh thu theo sản phẩm",
        data: productRevenueData.map((item) => item.DoanhThu),
        backgroundColor: productRevenueData.map((item) => item.color),
        borderColor: "#fff",
        borderWidth: 1,
      },
    ],
  };

  // Bar chart: Doanh thu theo tháng
  const barChartData = {
    labels: monthlyLabels,
    datasets: [
      {
        label: "Doanh thu theo tháng",
        data: monthlyRevenue,
        backgroundColor: "#4ea9ff",
      },
    ],
  };

  // Line chart: Doanh thu theo ngày
  const lineChartData = {
    labels: dailyRevenue.map((d) => d.Ngay),
    datasets: [
      {
        label: "Doanh thu theo ngày",
        data: dailyRevenue.map((d) => d.DoanhThu),
        borderColor: "#FF6384",
        backgroundColor: "#FF638433",
        fill: true,
      },
    ],
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Thống kê doanh thu</h2>

      {/* Doanh thu theo sản phẩm */}
      <div style={styles.section}>
        <h3 style={styles.subtitle}>Doanh thu theo sản phẩm</h3>
        {pieChartData.labels.length > 0 ? (
          <div style={{ maxWidth: 600 }}>
            <Pie data={pieChartData} />
          </div>
        ) : (
          <p>Không có dữ liệu sản phẩm bán chạy</p>
        )}
      </div>

      {/* Legend sản phẩm */}
      <div style={styles.legend}>
        {productRevenueData.map((item) => (
          <div key={item.MaSanPham} style={styles.legendItem}>
            <div style={{ ...styles.legendColor, backgroundColor: item.color }} />
            <span>
              [{item.MaSanPham}] {item.TenSanPham} – {item.DoanhThu.toLocaleString()}₫
            </span>
          </div>
        ))}
      </div>

      {/* 2 cột: Doanh thu tháng & Doanh thu ngày */}
      <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginBottom: 40 }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3 style={styles.subtitle}>Doanh thu theo tháng</h3>
          {barChartData.labels.length > 0 ? <Bar data={barChartData} /> : <p>Không có dữ liệu</p>}
        </div>

        <div style={{ flex: 1, minWidth: 300 }}>
          <h3 style={styles.subtitle}>Doanh thu theo ngày</h3>
          <div style={{ marginBottom: 10 }}>
            <label style={{ marginRight: 8 }}>Chọn ngày:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ padding: 4, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </div>
          {dailyRevenue.length > 0 ? <Line data={lineChartData} /> : <p>Không có dữ liệu cho ngày này</p>}
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: { padding: 20, fontFamily: "sans-serif" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 24 },
  section: { marginBottom: 40 },
  subtitle: { fontSize: 18, fontWeight: 600, marginBottom: 10 },
  legend: { marginTop: 10, marginBottom: 30 },
  legendItem: { display: "flex", alignItems: "center", marginBottom: 6, fontSize: 14 },
  legendColor: { width: 16, height: 16, marginRight: 8, borderRadius: 4, border: "1px solid #ccc" },
};
