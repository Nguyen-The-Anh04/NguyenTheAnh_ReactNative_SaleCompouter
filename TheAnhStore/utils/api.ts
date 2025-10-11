// utils/api.ts
//ko có 172 thì load được trên web
export const API_BASE = 'http://localhost:3000';

// 172 mã ip điện thoại phát ra ( chạy trên điện thoại )
//export const API_BASE = 'http://172.20.10.2:3000';

//
export async function fetchProductById(id: number) {
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  if (!res.ok) throw new Error("Lỗi khi lấy sản phẩm");
  return await res.json();
}


// 📥 Lấy tất cả sản phẩm
export async function fetchProducts() {
  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (!res.ok) {
      throw new Error('Lỗi khi gọi API');
    }
    return await res.json();
  } catch (err) {
    console.error('❌ Lỗi khi fetch sản phẩm:', err);
    return [];
  }
}

// ✏️ Cập nhật sản phẩm (PUT)
export async function updateProduct(id: number, data: any) {
  try {
    const res = await fetch(`${API_BASE}/api/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error('Lỗi khi cập nhật sản phẩm');
    }

    return await res.json();
  } catch (err) {
    console.error('❌ Lỗi khi cập nhật sản phẩm:', err);
    return null;
  }
}

// 🗑 Xóa sản phẩm (DELETE)
export async function deleteProduct(id: number) {
  try {
    const res = await fetch(`${API_BASE}/api/products/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      throw new Error('Lỗi khi xóa sản phẩm');
    }

    return await res.json();
  } catch (err) {
    console.error('❌ Lỗi khi xóa sản phẩm:', err);
    return null;
  }
}
