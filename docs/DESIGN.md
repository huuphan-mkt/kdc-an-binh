# 🎨 DESIGN: KDC An Bình Website

**Ngày tạo:** 04/02/2026
**Dựa trên:** [Implementation Plan](../implementation_plan.md) & Current Codebase

---

## 1. Kiến Trúc Hệ Thống (Architecture)

Website được thiết kế theo mô hình **Static Multi-Page Application (MPA)**, tối ưu cho SEO và tốc độ tải trang.

- **Stack:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript.
- **Hosting:** Static Hosting (Github Pages / Vercel / Netlify).
- **Data:** Hardcoded trong HTML (hiện tại) → Có thể nâng cấp lên JSON/API.

### Sơ Đồ Component

```mermaid
graph TD
    A[index.html] --> H[Header Component]
    A --> F[Footer Component]
    B[vi-tri.html] --> H
    B --> F
    C[tiem-nang.html] --> H
    C --> F
    D[gio-hang.html] --> H
    D --> F
    E[lien-he.html] --> H
    E --> F
    
    J[app.js] --> K[Mobile Menu Logic]
    J --> L[Scroll Effects]
    J --> M[Inventory Filter]
```

---

## 2. Mô Hình Dữ Liệu (Data Schema)

Mặc dù chưa có Database, dữ liệu được cấu trúc trong HTML như sau:

### 📦 Inventory Item (Sản phẩm)

Dữ liệu hiển thị trên `gio-hang.html`:

| Trường (Field) | Kiểu | Mô tả | Ví dụ |
|---|---|---|---|
| `id` | String | Mã lô đất | "A5-12" |
| `status` | Enum | Trạng thái | `open`, `sold`, `vip` |
| `area` | Number | Diện tích (m²) | 100 |
| `dimensions` | String | Kích thước | "5x20" |
| `price` | String | Giá bán (ước lượng) | "39-42 Triệu/m²" |
| `features` | Array | Đặc điểm nổi bật | ["Mặt tiền 30m", "Gần công viên"] |

### 🛠️ Project Info (Thông tin dự án)

Dữ liệu hiển thị trên `index.html` và `tiem-nang.html`:

| Trường | Giá trị |
|---|---|
| Quy mô | 17.8 ha |
| Số lượng | 773 nền |
| Pháp lý | Sổ hồng riêng |
| Hạ tầng | Điện âm, nước máy |

---

## 3. Danh Sách Màn Hình (Screen Flow)

| # | Trang | Tên File | Mục đích Chính | Key Features |
|---|---|---|---|---|
| 1 | **Tổng Quan** | `index.html` | First Impression & Trust | Hero Video, Project Stats, Trust indicators |
| 2 | **Vị Trí** | `vi-tri.html` | Location Marketing | Google Maps, Nearby Amenities list |
| 3 | **Tiềm Năng** | `tiem-nang.html` | Investment Pitch | Growth Chart, Comparison Table (So sánh giá) |
| 4 | **Giỏ Hàng** | `gio-hang.html` | Sales Funnel | Product Grid, Filter (All/Open/VIP), Status badges |
| 5 | **Liên Hệ** | `lien-he.html` | Conversion | Lead Form, Hotline, Office Map |

---

## 4. Hành Trình Người Dùng (User Journey)

### 📍 P1: Nhà Đầu Tư Tìm Kiếm Cơ Hội

1. **Truy cập** `index.html` → Bị ấn tượng bởi Hero Video & thông điệp "Di Sản Xanh".
2. **Xem nhanh** thông số dự án (17.8ha, pháp lý minh bạch).
3. **Click** "Phân tích lợi nhuận" → Chuyển sang `tiem-nang.html`.
4. **Xem** biểu đồ tăng trưởng & so sánh giá → Thấy rẻ hơn khu vực lân cận.
5. **Click** "Xem Giỏ Hàng" → Chuyển sang `gio-hang.html`.
6. **Lọc** các lô "VIP" hoặc "Mở Bán".
7. **Click** "Nhận Báo Giá" → Chuyển sang `lien-he.html`.
8. **Điền Form** → Hoàn tất.

---

## 5. Checklist Kiểm Tra (Acceptance Criteria)

### ✅ Navigation & Layout

- [x] Header hiển thị cố định (Sticky) trên mọi trang.
- [x] Link trang hiện tại (Active state) phải sáng màu vàng.
- [x] Mobile Menu hoạt động (Mở/Đóng mượt mà).

### ✅ Trang Giỏ Hàng

- [x] Hiển thị lưới sản phẩm (Grid) responsive (1 cột mobile, 3 cột desktop).
- [x] Filter hoạt động đúng logic:
  - Chọn "Đang Mở Bán": Chỉ hiện lô Open + VIP.
  - Chọn "Suất VIP": Chỉ hiện lô VIP.
  - Chọn "Tất cả": Hiện hết (cả đã bán).
- [x] Badge trạng thái (Mở bán/Đã bán/VIP) hiển thị đúng màu.

### ✅ Trang Liên Hệ

- [x] Form có validate cơ bản (required fields).
- [x] Hotline click-to-call.
- [x] Google Maps hiển thị đúng vị trí.

---

## 6. Đề Xuất Nâng Cấp (Future Roadmap)

1. **Dynamic Data:** Chuyển danh sách sản phẩm sang file `data/inventory.json` và dùng JS để render → Dễ cập nhật hơn sửa HTML.
2. **CMS Integration:** Kết nối Google Sheets để nhân viên kinh doanh tự update giỏ hàng.
3. **Analytics:** Gắn Google Analytics/Facebook Pixel để đo lường chuyển đổi.
4. **SEO Advanced:** Thêm Schema.org Markup cho Bất động sản.

---
*Tạo bởi Antigravity Solution Designer*
