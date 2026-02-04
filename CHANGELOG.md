# Changelog - KDC An Bình Website

Tất cả thay đổi quan trọng của dự án được ghi lại tại đây.

---

## [2026-02-04] - Phase 7 Complete

### ✨ Added

- **Hero Slider**: Contextual auto-scrolling image slider cho 3 trang con
  - `vi-tri.html`: 4 ảnh (bản đồ, quy hoạch, vị trí)
  - `tiem-nang.html`: 4 ảnh (hạ tầng, đường xá, phát triển)
  - `gio-hang.html`: 6 ảnh (lô đất thực tế)
- **SEO Meta Tags**: Optimized title, description, keywords, OpenGraph cho tất cả 5 trang
- **Real Images**: Thay thế placeholders bằng ảnh thực tế từ dự án

### 🔧 Changed

- Slider design: Từ full-bleed background → Floating frame (khung nổi bo tròn)
- Slider logic: Viết lại `initHeroSlider()` để fix bug z-index

### 🐛 Fixed

- Slider không hiện ảnh: z-index từ `0` → `1`

---

## [2026-02-04] - Phase 6 Complete

### ✨ Added

- **CMS Integration Ready**: `fetchInventory()` hỗ trợ cả JSON và CSV
- **Analytics Placeholders**: GA4 + Facebook Pixel trong `<head>` tất cả trang
- **Schema.org SEO**: JSON-LD cho RealEstateListing, Place, Product

---

## [2026-02-04] - Phase 5 Complete

### ✨ Added

- **Dynamic Inventory**: Dữ liệu load từ `data/inventory.json`
- **Client-side Filtering**: Lọc theo trạng thái (Tất cả / Đang bán / Đã bán)
- **Image Support**: Mỗi lô đất có ảnh minh họa

### 🔧 Changed

- `renderInventory()`: Tạo card động với ảnh, badge, thông tin chi tiết

---

## [2026-02-03] - Phase 4 Complete

### ✨ Added

- **Multi-Page Structure**: Tách thành 5 trang riêng biệt
  - `index.html` - Trang chủ
  - `vi-tri.html` - Vị trí
  - `tiem-nang.html` - Tiềm năng
  - `gio-hang.html` - Giỏ hàng
  - `lien-he.html` - Liên hệ
- **Responsive Navigation**: Mobile hamburger menu

### 🔧 Changed

- Header/Footer: Embedded inline (tránh CORS khi mở local)

---

## [2026-02-03] - Phase 1-3 Complete

### ✨ Added

- Project initialization
- Core sections: Hero, Trust, Analysis, Inventory, Contact
- Eco-Luxury design theme với Tailwind CSS
- Sticky CTA button

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| Total Pages | 5 |
| Inventory Items | 15 lô đất |
| Slider Images | 15 hình |
| Lines of JS | ~275 |
| Status | ✅ Production Ready |

---

## 🚀 Next Steps

1. Deploy lên hosting (Vercel/Netlify recommended)
2. Thay placeholder Analytics IDs bằng ID thật
3. Kết nối Google Sheets nếu cần CMS
4. Cập nhật inventory.json khi có bảng giá mới
