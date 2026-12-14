# ADV-K24 — AIDD Session 06 (Bài tập 1): Cùng một lời giao, trước và sau khi có quy ước (`app-b`)

## Nội dung nộp bài

- [`AGENTS.md`](./AGENTS.md): File quy ước dự án (10 quyết định cụ thể, kiểm được trực tiếp trên web, tổng hợp từ tin nhắn nhóm và ảnh thiết kế).
- [`docs/design/`](./docs/design/): Hai ảnh thiết kế gốc (`rooms.png`, `my-bookings.png`).
- [`comparison.md`](./comparison.md): Bảng so sánh chi tiết từng quyết định giữa **Lượt A** (không có `AGENTS.md` & `docs/design/`) và **Lượt B** (có `AGENTS.md` & `docs/design/`) cùng bằng chứng kiểm thử thực tế và kết luận.
- [`docs/comparison/`](./docs/comparison/): Ảnh chụp màn hình đặt cạnh nhau giữa Lượt A và Lượt B (`compare-rooms.png`, `compare-my-bookings.png`, `compare-after-cancel.png`) và các ảnh kiểm chứng bổ sung của Lượt B (`round-b-booking.png`, `round-b-cancel-confirm.png`, `round-b-rooms-mobile.png`).

## Cách chạy cục bộ

```bash
npm install
npm run server   # API chạy tại http://localhost:5191
npm run dev      # Giao diện chạy tại http://localhost:5190
```

## Tóm tắt kết quả so sánh

- **Lượt A (`app-a`, không có quy ước):** 5/10 quyết định đạt trọn vẹn — sai màu chủ đạo (dùng `#1d4ed8` thay vì `#b3121b`), sai bố cục điều hướng (2 tab thay vì 3 tab), và hủy lịch bằng `DELETE` xóa mất bản ghi.
- **Lượt B (`app-b`, có `AGENTS.md` + `docs/design/`):** 10/10 quyết định đạt — bám sát thiết kế, đúng màu `#b3121b`, hiển thị ngày `DD/MM/YYYY`, xác nhận trước khi hủy, đổi trạng thái `Đã hủy` (soft-cancel) bền vững sau khi tải lại trang và giải phóng khung giờ đặt lại được.
