# Quy ước dự án Đặt phòng họp

Đọc kèm ảnh bố cục tại `docs/design/rooms.png` và `docs/design/my-bookings.png` trước khi dựng giao diện.

1. **Màu chủ đạo `#b3121b`:** Tiêu đề ứng dụng trên thanh điều hướng, các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và mục điều hướng đang chọn (chữ đỏ kèm đường gạch chân đỏ) dùng màu `#b3121b`.
2. **Thanh điều hướng ba màn và giữ nguyên màn cũ:** Thanh trên cùng có đúng ba mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` theo bố cục trong `docs/design/`; giữ màn `Đặt phòng` hoạt động bình thường.
3. **Danh sách trình bày bằng thẻ (card), không dùng bảng:** Cả màn `Phòng họp` và màn `Lịch của tôi` hiển thị từng mục bằng thẻ xếp lưới responsive (co về 1 cột trên màn hình nhỏ/điện thoại), tuyệt đối không dùng `<table>`.
4. **Định dạng ngày `DD/MM/YYYY` trên giao diện:** Mọi ngày hiển thị cho người dùng (kể cả ô chọn ngày trên form `Đặt phòng`, không phụ thuộc định dạng locale mặc định của `<input type="date">`) viết dạng ngày/tháng/năm (ví dụ `14/12/2026`); dữ liệu gửi API và lưu trong SQLite vẫn giữ định dạng ISO `YYYY-MM-DD` (ví dụ `2026-12-14`).
5. **Màn `Phòng họp` chỉ xem lịch theo ngày và chuyển đặt phòng:** Có bộ chọn ngày (mặc định `2026-12-14`, hiển thị dạng `Ngày: DD/MM/YYYY`); mỗi thẻ phòng hiển thị tên phòng, sức chứa (`Sức chứa: X người`), các khung giờ đã đặt trong ngày đó (dạng `HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` mở màn `Đặt phòng` với phòng và ngày được chọn sẵn. Không có chức năng thêm, sửa hoặc xóa phòng họp.
6. **Hủy lịch đổi trạng thái, không xóa bản ghi:** Khi hủy lịch, cập nhật trạng thái trong SQLite thành `cancelled` (hiển thị `Đã hủy`), không xóa dòng dữ liệu; thẻ lịch bị hủy vẫn còn trong `Lịch của tôi` với nhãn `Đã hủy`, ẩn nút `Hủy lịch`, và khung giờ đó được giải phóng để đặt mới không bị báo trùng.
7. **Hỏi xác nhận trước khi hủy lịch:** Khi bấm nút `Hủy lịch`, phải hiển thị hộp thoại xác nhận bằng tiếng Việt; nếu người dùng hủy bỏ thì giữ nguyên trạng thái `Đã đặt`, chỉ đổi sang `Đã hủy` khi người dùng xác nhận.
8. **Một người dùng thử là `Nam`, không làm đăng nhập:** Không tạo màn đăng nhập, đăng ký hay chuyển tài khoản; màn `Lịch của tôi` chỉ hiển thị các lịch của `Nam` (bao gồm cả lịch `Đã đặt` và `Đã hủy`), bền vững sau khi tải lại trang.
9. **Không sao chép dữ liệu giả từ ảnh mockup:** Chỉ dùng dữ liệu thật từ SQLite (`server/db.js`), không thêm các phòng, tên hay lịch minh họa trong ảnh thiết kế (ví dụ `Ôn tập sprint`) vào cơ sở dữ liệu hay giao diện.
10. **Ngôn ngữ hiển thị 100% tiếng Việt:** Toàn bộ tiêu đề, nhãn trạng thái (`Đã đặt`, `Đã hủy`), nút bấm, hộp thoại xác nhận và thông báo thành công/lỗi đều dùng tiếng Việt.
