# Y Khoa Thực Chứng — Bản Tách File Tĩnh (Không cần Build)

Toàn bộ mã nguồn đã được tách thành các file CSS, dữ liệu và JS thuần tĩnh. **Không cần Node, không cần npm, không cần build hay cài công cụ nào.**

## Cách chạy ngay
- **Trên máy tính (Mac/Windows):** Giải nén thư mục rồi **nhấp đúp trực tiếp file `index.html`** để mở bằng Safari hoặc Chrome.
- **Đưa lên web (GitHub Pages / Netlify / Cloudflare Pages):** Kéo thả nguyên thư mục này lên là chạy ngay.

## Cấu trúc file dễ sửa
- `index.html` — Khung giao diện và thứ tự nạp file
- `styles/` — `tokens.css` (màu sắc/font), `layout.css` (khung iPhone), `components.css` (thẻ, nút, bảng)
- `data/` — `diseases.js` (100 bệnh), `nutrients.js` (72 dưỡng chất), `drugs.js` (37 nhóm thuốc), `tips.js` (64 giao thức), `screening.js` (lịch tầm soát)
- `js/` — `store.js`, `calculators.js`, `search.js`, `render-tabs.js`, `render-sheets.js`, `gestures.js`, `main.js`

*Mẹo bảo trì:* Khi sửa nội dung trong `data/*.js` hoặc `styles/*.css`, chỉ cần lưu file và bấm **Tải lại trang (Cmd+R / F5)** trên trình duyệt để xem ngay kết quả.
