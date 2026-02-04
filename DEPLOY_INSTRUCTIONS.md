# 🚀 Hướng dẫn Deploy lên GitHub Pages

Em đã chuẩn bị sẵn sàng code và Git ở dưới máy. Anh làm theo 3 bước này để website chạy online nhé:

## Bước 1: Tạo Repository trên GitHub

1. Truy cập [github.com/new](https://github.com/new).
2. Tên Repository: `kdc-an-binh` (hoặc tên tùy thích).
3. Chọn **Public**.
4. **KHÔNG** chọn "Add a README file" (vì mình đã có code sẵn).
5. Bấm **Create repository**.

## Bước 2: Đẩy code lên GitHub

Sau khi tạo xong, anh sẽ thấy một trang hướng dẫn. Hãy copy dòng code ở mục **"…or push an existing repository from the command line"**.

Nó sẽ trông giống như này (Copy và Paste vào terminal của VS Code):

```bash
git remote add origin https://github.com/YOUR_USERNAME/kdc-an-binh.git
git branch -M main
git push -u origin main
```

*(Thay `YOUR_USERNAME` bằng tên GitHub của anh)*

## Bước 3: Bật GitHub Pages

1. Vào tab **Settings** của repository vừa tạo.
2. Chọn menu **Pages** ở cột bên trái.
3. Mục **Build and deployment** > **Source**: Chọn `Deploy from a branch`.
4. Mục **Branch**: Chọn `main` và folder `/(root)`.
5. Bấm **Save**.

---

## 🎉 Thành quả

Sau khoảng 1-2 phút, anh sẽ thấy link website hiện ra ở trên cùng trang Settings > Pages đó.
Ví dụ: `https://your-username.github.io/kdc-an-binh/`

Website sẽ hoạt động hoàn hảo với đầy đủ tính năng:

- ✅ Slider ảnh mượt mà
- ✅ Giỏ hàng động
- ✅ Form liên hệ
- ✅ Giao diện Mobile
