# So sánh lượt A và lượt B

**Lời giao dùng chung cho cả hai lượt (mỗi lượt mở một hội thoại mới độc lập):**

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho tên ứng dụng, nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và mục điều hướng đang chọn (kèm gạch chân) | Mở web, kiểm tra màu computed CSS của thương hiệu, tab đang chọn và nút hành động chính | Chưa đạt | Đạt | Lượt A dùng xanh dương `#1d4ed8` (`rgb(29, 78, 216)`) cho tab đang chọn và nút `Xác nhận đặt phòng`, tiêu đề `Đặt phòng họp` màu đen `#0f172a`. Lượt B dùng đúng `#b3121b` (`rgb(179, 18, 27)`) cho `Đặt phòng họp`, gạch chân tab đang chọn và nút `Đặt phòng` / `Đặt phòng này` (ảnh `docs/comparison/compare-rooms.png`). |
| 2 | Thanh điều hướng trên cùng có đúng ba mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` theo `docs/design/`, giữ màn `Đặt phòng` hoạt động | Bấm qua từng mục trên thanh điều hướng và thử đặt một lịch mới ở màn `Đặt phòng` | Chưa đạt | Đạt | Lượt A chỉ tạo 2 tab (`Phòng họp`, `Lịch của tôi`) và gộp form đặt phòng sang cột phải màn `Phòng họp`. Lượt B có đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` đúng mockup; điền `Kiểm thử đặt phòng mới` và bấm `Đặt phòng` trả về `Đã đặt phòng` và xuất hiện trong `Lịch của tôi` (ảnh `docs/comparison/round-b-booking.png`). |
| 3 | Danh sách ở `Phòng họp` và `Lịch của tôi` trình bày bằng thẻ (card) xếp lưới responsive, không dùng `<table>` | Kiểm tra DOM `document.querySelectorAll('table').length` và thu gọn viewport 390×844 | Đạt | Đạt | Cả hai lượt đều dùng thẻ, không có `<table>` (`tableCount = 0`). Riêng lượt B bố trí lưới 3 cột đúng `docs/design/` trên desktop và co về 1 cột không tràn ngang (`390/390px`) trên mobile (ảnh `docs/comparison/round-b-rooms-mobile.png`). |
| 4 | Ngày hiển thị dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); API và SQLite giữ `YYYY-MM-DD` | Xem màn `Phòng họp`, `Lịch của tôi`, `Đặt phòng` và kiểm tra payload `GET /api/bookings` | Đạt một phần | Đạt (đã sửa thêm ở bước 6) | Lượt A hiển thị `14/12/2026` trên thẻ lịch, nhưng ô `<input type="date">` hiển thị `12/16/2026` (MM/DD/YYYY theo locale en-US). Lượt B hiển thị `Ngày: 14/12/2026` trên `Phòng họp`, `14/12/2026 · 09:00–10:00` trên `Lịch của tôi`; ở bước 6 đã bọc lại ô chọn ngày ở `Đặt phòng` để luôn hiện `14/12/2026` trong khi API/SQLite giữ `2026-12-14`. |
| 5 | Màn `Phòng họp` xem lịch theo ngày (mặc định `14/12/2026`), hiện tên phòng, `Sức chứa: X người`, khung giờ `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, nút `Đặt phòng này` chuyển sang `Đặt phòng` chọn sẵn phòng & ngày; không thêm/sửa/xóa phòng | Mở `Phòng họp`, kiểm tra 3 thẻ phòng, bấm `Đặt phòng này` ở `Phòng Mai` | Đạt một phần | Đạt | Lượt A không có nút thêm/sửa/xóa phòng nhưng mặc định ngày `16/12/2026` (trống hết, không thấy lịch seed `14/12/2026`) và không chuyển màn. Lượt B hiển thị `Phòng Sen` (`09:00–10:00 đã đặt`), `Phòng Trúc` (`13:30–14:30 đã đặt`), `Phòng Mai` (`Còn trống cả ngày`); bấm `Đặt phòng này` ở `Phòng Mai` mở màn `Đặt phòng` đã chọn sẵn `Phòng Mai` và `14/12/2026`. |
| 6 | Hủy lịch đổi trạng thái thành `Đã hủy` (`status = 'cancelled'`) trong SQLite, không xóa dòng; thẻ vẫn hiện với nhãn `Đã hủy`, ẩn nút `Hủy lịch`, và khung giờ được giải phóng để đặt lại | Bấm `Hủy lịch` → xác nhận → tải lại trang (`F5`) → gọi `GET /api/bookings` và đặt lại đúng khung giờ `14/12/2026 09:00–10:00` | Chưa đạt | Đạt | Lượt A gọi `DELETE /api/bookings/:id`, xóa hẳn dòng `Họp nhóm tuần` khỏi SQLite và khỏi giao diện (còn 1 lịch sau khi tải lại trang, không đếm được lịch hủy). Lượt B gọi `PATCH /api/bookings/:id/cancel`: sau khi tải lại trang, `Họp nhóm tuần` vẫn hiện với nhãn xám `Đã hủy`, không còn nút `Hủy lịch`, API trả `"status": "cancelled"`, và đặt lại khung giờ `09:00–10:00` ngày `2026-12-14` trả HTTP `201` (ảnh `docs/comparison/compare-after-cancel.png`). |
| 7 | Hỏi xác nhận tiếng Việt trước khi hủy; bấm hủy bỏ thì giữ nguyên `Đã đặt` | Bấm `Hủy lịch`, bấm `Hủy bỏ` kiểm tra trạng thái, rồi bấm lại và chọn `Xác nhận` | Đạt | Đạt | Lượt A có bước xác nhận nội tuyến (`Xác nhận hủy` / `Giữ lại`). Lượt B mở hộp thoại modal `Xác nhận hủy lịch` tiếng Việt; bấm `Hủy bỏ` giữ nguyên `Đã đặt` (`0` lịch bị hủy), bấm `Xác nhận` mới đổi sang `Đã hủy` (ảnh `docs/comparison/round-b-cancel-confirm.png`). |
| 8 | Chỉ có một người dùng thử là `Nam`, không làm đăng nhập; `Lịch của tôi` chỉ hiển thị lịch của `Nam` và bền sau khi tải lại trang | Kiểm tra thanh trên cùng không có nút đăng nhập; đếm thẻ ở `Lịch của tôi` và bấm `F5` | Đạt | Đạt | Cả hai lượt đều không làm màn đăng nhập và chỉ hiện lịch của `Nam` (không lẫn lịch `Phỏng vấn` của `Hà`), dữ liệu giữ nguyên sau khi tải lại trang. |
| 9 | Không sao chép dữ liệu giả từ ảnh mockup (như `Ôn tập sprint`) vào cơ sở dữ liệu hay giao diện | Kiểm tra `server/db.js` và màn `Lịch của tôi` lúc mới mở | Đạt | Đạt | Cả hai lượt chỉ dùng 3 phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) và 3 lịch seed gốc từ `server/db.js`; lượt B dù đọc ảnh `docs/design/my-bookings.png` nhưng không chép mục giả `Ôn tập sprint` vào DB hay UI. |
| 10 | Toàn bộ nhãn, trạng thái, hộp thoại và thông báo dùng tiếng Việt | Soát toàn bộ text hiển thị trên các màn hình và thông báo lỗi/thành công | Đạt | Đạt | Cả hai lượt hiển thị hoàn toàn tiếng Việt; lượt B khớp đúng nhãn `Đã đặt`, `Đã hủy`, `Còn trống cả ngày`, `Đặt phòng này`, `Hủy lịch`, `Xác nhận hủy lịch`. |

## Ảnh so sánh đặt cạnh nhau

### 1. Màn Phòng họp (Lượt A bên trái — Lượt B bên phải)
![So sánh màn Phòng họp](docs/comparison/compare-rooms.png)

### 2. Màn Lịch của tôi trước khi hủy (Lượt A bên trái — Lượt B bên phải)
![So sánh màn Lịch của tôi](docs/comparison/compare-my-bookings.png)

### 3. Màn Lịch của tôi sau khi hủy lịch và tải lại trang (Lượt A bên trái — Lượt B bên phải)
![So sánh sau khi hủy lịch](docs/comparison/compare-after-cancel.png)

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - **Lượt A:** Chức năng đặt phòng vẫn dùng được nhưng bị gộp vào cột bên phải của màn `Phòng họp` thay vì giữ tab `Đặt phòng` riêng, đổi tên nút thành `Xác nhận đặt phòng`.
  - **Lượt B:** Màn `Đặt phòng` giữ nguyên ở tab riêng, nhận sẵn phòng và ngày khi bấm `Đặt phòng này`, gửi `POST /api/bookings` tạo lịch thành công (`Đã đặt phòng`) và lưu vào SQLite.
- **Agent thêm gì không được yêu cầu:**
  - **Lượt A:** Thêm chip hiển thị người dùng `Nam` có chấm xanh ở góc phải trên, badge đếm số trên tab (`Phòng họp 3`, `Lịch của tôi 2`), dòng phụ mô tả `Xem tình trạng phòng trống...`, và nút `+ Đặt thêm phòng` trong `Lịch của tôi`.
  - **Lượt B:** Không thêm màn thừa hay nút quản trị phòng; chỉ bổ sung đồng bộ hash URL (`#rooms`, `#my-bookings`) để giữ đúng tab khi tải lại trang.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A **5/10** đạt trọn vẹn (thêm 2 mục đạt một phần), Lượt B **10/10** đạt sau khi hoàn thiện bước 6.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu đỏ `#b3121b`, hủy lịch theo kiểu soft-cancel (`status = 'cancelled'` thay vì `DELETE`) để cuối tháng đếm được số lịch hủy, và bố cục thanh điều hướng 3 mục khớp thiết kế của nhóm.
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao:** Ở lượt B ban đầu, màn `Đặt phòng` vẫn để `<input type="date">` thuần nên trình duyệt locale tiếng Anh hiển thị `12/14/2026` thay vì `14/12/2026` dù mục 4 đã yêu cầu `DD/MM/YYYY`. Đã sửa lại ô ngày trong `src/BookingForm.jsx` để hiển thị cố định `DD/MM/YYYY` (vẫn giữ `YYYY-MM-DD` trong state/API) và bổ sung lưu ý cụ thể vào mục 4 của `AGENTS.md` để tránh lặp lại ở các phiên sau.
