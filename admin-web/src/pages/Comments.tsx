import  { useEffect, useState } from "react";
import { API_BASE_URL } from "../utils/config";

type Review = {
  DanhGiaID: number;
  UserID: number;
  SanPhamID: number;
  NoiDung: string;
  SoSao: number;
  PhanHoi?: {
    PhanHoiID: number;
    NoiDung: string;
  };
};

export default function ReviewList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyDraft, setReplyDraft] = useState<Record<number, string>>({});

  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/danhgia`);
      if (!res.ok) throw new Error("❌ Lỗi khi lấy đánh giá");
      const data: Review[] = await res.json();

      const reviewsWithReply = await Promise.all(
        data.map(async (r) => {
          const resp = await fetch(`${API_BASE_URL}/api/phanhoi/${r.DanhGiaID}`);
          if (!resp.ok) return { ...r, PhanHoi: undefined };
          const phanHoiData = await resp.json();
          return { ...r, PhanHoi: phanHoiData.length > 0 ? phanHoiData[0] : undefined };
        })
      );

      setReviews(reviewsWithReply);
    } catch (err) {
      console.error("🔥 fetchReviews error:", err);
      alert("Không thể tải đánh giá");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleCreateReply = async (danhGiaId: number, content: string) => {
    if (!content.trim()) {
      alert("❌ Vui lòng nhập nội dung phản hồi");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/phanhoi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ DanhGiaID: danhGiaId, AdminID: 1, NoiDung: content }),
      });
      if (!res.ok) throw new Error("❌ Lỗi khi tạo phản hồi");
      alert("✅ Đã tạo phản hồi");
      setReplyDraft((prev) => ({ ...prev, [danhGiaId]: "" }));
      fetchReviews();
    } catch (err) {
      console.error("🔥 createReply error:", err);
      alert("Không thể tạo phản hồi");
    }
  };

  const handleUpdateReply = async (phanHoiId: number, content: string) => {
    if (!content.trim()) {
      alert("❌ Vui lòng nhập nội dung phản hồi");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/phanhoi/${phanHoiId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ NoiDung: content }),
      });
      if (!res.ok) throw new Error("❌ Lỗi khi cập nhật phản hồi");
      alert("✅ Đã cập nhật phản hồi");
      setReplyDraft((prev) => ({ ...prev, [phanHoiId]: "" }));
      fetchReviews();
    } catch (err) {
      console.error("🔥 updateReply error:", err);
      alert("Không thể cập nhật phản hồi");
    }
  };

  if (loading)
    return <div style={{ textAlign: "center", marginTop: 50 }}>Đang tải đánh giá...</div>;

  return (
    <div style={{ padding: 10 }}>
      {reviews.map((item) => {
        const phanHoiId = item.PhanHoi?.PhanHoiID;

        return (
          <div
            key={item.DanhGiaID}
            style={{
              backgroundColor: "#fff",
              padding: 12,
              borderRadius: 10,
              marginBottom: 12,
              boxShadow: "0 3px 5px rgba(0,0,0,0.1)",
            }}
          >
            <p style={{ fontSize: 16, fontWeight: "bold", color: "#f39c12" }}>⭐ {item.SoSao}</p>
            <p style={{ fontSize: 15, margin: "4px 0" }}>{item.NoiDung}</p>
            <p style={{ fontSize: 13, color: "gray" }}>👤 User ID: {item.UserID}</p>
            <p style={{ fontSize: 13, color: "#0984e3", marginBottom: 5 }}>
              📦 Product ID: {item.SanPhamID}
            </p>

            {item.PhanHoi ? (
              <div style={{ marginTop: 8, padding: 8, backgroundColor: "#f1f2f6", borderRadius: 6 }}>
                <p style={{ fontSize: 13, fontWeight: "bold", color: "#0984e3" }}>
                  👨💻 Admin phản hồi:
                </p>
                <p style={{ fontSize: 14, color: "#2d3436" }}>{item.PhanHoi.NoiDung}</p>

                <input
                  type="text"
                  value={replyDraft[phanHoiId!] || item.PhanHoi.NoiDung}
                  onChange={(e) =>
                    setReplyDraft((prev) => ({ ...prev, [phanHoiId!]: e.target.value }))
                  }
                  style={{
                    border: "1px solid #aaa",
                    borderRadius: 5,
                    padding: 8,
                    marginBottom: 6,
                    width: "100%",
                  }}
                />
                <button
                  onClick={() =>
                    handleUpdateReply(phanHoiId!, replyDraft[phanHoiId!] || item.PhanHoi!.NoiDung)
                  }
                  style={{
                    backgroundColor: "#28a745",
                    color: "#fff",
                    fontWeight: "bold",
                    padding: 8,
                    border: "none",
                    borderRadius: 5,
                    cursor: "pointer",
                  }}
                >
                  Cập nhật phản hồi
                </button>
              </div>
            ) : (
              <div style={{ marginTop: 8 }}>
                <input
                  type="text"
                  placeholder="Nhập phản hồi..."
                  value={replyDraft[item.DanhGiaID] || ""}
                  onChange={(e) =>
                    setReplyDraft((prev) => ({ ...prev, [item.DanhGiaID]: e.target.value }))
                  }
                  style={{
                    border: "1px solid #aaa",
                    borderRadius: 5,
                    padding: 8,
                    marginBottom: 6,
                    width: "100%",
                  }}
                />
                <button
                  onClick={() =>
                    handleCreateReply(item.DanhGiaID, replyDraft[item.DanhGiaID] || "")
                  }
                  style={{
                    backgroundColor: "#28a745",
                    color: "#fff",
                    fontWeight: "bold",
                    padding: 8,
                    border: "none",
                    borderRadius: 5,
                    cursor: "pointer",
                  }}
                >
                  Gửi phản hồi
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
