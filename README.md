# Y Khoa Thực Chứng — Bản Tách File Tĩnh (Không cần Build)

Toàn bộ mã nguồn đã được tách thành các file CSS, dữ liệu và JS thuần tĩnh. **Không cần Node, không cần npm, không cần build để chạy hay sửa nội dung.** Node (từ bản 18) chỉ cần khi muốn chạy kiểm thử hoặc đổi số phiên bản tự động.

## Cách chạy ngay
- **Trên máy tính (Mac/Windows):** Giải nén thư mục rồi **nhấp đúp trực tiếp file `index.html`** để mở bằng Safari hoặc Chrome.
- **Đưa lên web (GitHub Pages / Netlify / Cloudflare Pages):** Kéo thả nguyên thư mục này lên là chạy ngay.

## Cấu trúc file dễ sửa
- `index.html` — Khung giao diện và thứ tự nạp file
- `styles/` — `tokens.css` (bảng màu sáng/tối, bo góc, bóng đổ), `layout.css` (khung màn hình, header, ô tìm kiếm), `components.css` (thẻ, nút, bảng, thanh điều hướng), `home.css` (trang Tổng quan)
- `data/` — `diseases.js` (100 bệnh), `nutrients.js` (72 dưỡng chất), `drugs.js` (37 nhóm thuốc), `drug-ingredients.js` (hoạt chất và biệt dược), `interaction-rules.js` (quy tắc tương tác thuốc), `tips.js` (64 giao thức), `screening.js` (lịch tầm soát)
- `js/` — `store.js`, `row-icons.js` (biểu tượng và màu của từng nhóm nội dung), `home.js` (trang Tổng quan, danh sách mẹo hôm nay), `calculators.js`, `interaction-engine.js` (kiểm tra tương tác), `search.js`, `navigation.js` (nút Quay lại và đường dẫn từng mục), `render-tabs.js`, `render-sheets.js`, `gestures.js`, `main.js`
- `tests/`, `tools/`, `package.json` — kiểm thử và phát hành. Người dùng không tải các file này; có thể bỏ khi đưa lên web.

## Đổi màu hoặc biểu tượng
- Màu: sửa trong `styles/tokens.css`, có một khối cho nền sáng và một khối cho nền tối. Màu đỏ chỉ dùng cho cấp cứu và cảnh báo nguy hiểm.
- Biểu tượng của hệ cơ quan, nhóm dinh dưỡng, nhóm mẹo: sửa trong `js/row-icons.js`. Thêm nhóm nội dung mới thì khai báo thêm ở đây; kiểm thử sẽ báo nếu quên.
- Mẹo hôm nay: sửa `DAILY_TIP_IDS` trong `js/home.js`. Chỉ chọn mẹo chung, không chọn bài cấp cứu.

## Đường dẫn tới từng mục
Mỗi bài có đường dẫn riêng, ví dụ `index.html#/disease/gout`. Loại dùng được: `disease`, `nutrient`, `tip`, `drug`, `lab`, `food`. Đổi `id` của một bài sẽ làm hỏng các đường dẫn đã chia sẻ.

## Thêm thuốc hoặc quy tắc tương tác
1. Thêm hoạt chất vào `data/drug-ingredients.js`. Chỉ gắn `tag` khi **mọi** quy tắc dùng tag đó đều đúng với thuốc này.
2. Thêm quy tắc vào `data/interaction-rules.js`, kèm `sources` là nơi đã đối chiếu.
3. Chạy `node --test`. Nên nhờ dược sĩ xem lại trước khi phát hành.

## Khi phát hành phiên bản mới
```
node tools/release.mjs 5.0.1
```
Lệnh này đổi số phiên bản ở mọi nơi (`sw.js`, `version.json`, `index.html` và các file `js/`), ghi ngày phát hành rồi chạy kiểm thử. Thiếu một nơi thì người dùng sẽ không nhận được bản mới, nên không sửa tay. Để kiểm tra các nơi có khớp nhau không: `node tools/release.mjs --check`.

Ứng dụng tải ngầm bản mới rồi hiện nút **Cập nhật**; trang không tự tải lại. Nếu thêm file mới, khai báo thêm trong `CORE_ASSETS` của `sw.js`; kiểm thử sẽ báo nếu quên.

Trước mỗi lần phát hành, kiểm tra lại số và giờ trực trong `SUPPORT_HOTLINES` (`js/search.js`).

*Mẹo bảo trì:* Khi sửa nội dung trong `data/*.js` hoặc `styles/*.css`, chỉ cần lưu file và bấm **Tải lại trang (Cmd+R / F5)** trên trình duyệt để xem ngay kết quả.
