# Cài nơi nhận dữ liệu (Google Apps Script), khoảng 5 phút

Làm một lần. Sau đó, dữ liệu của mọi người tự về thư mục **Signora Collector data** trong Google
Drive của bạn. Chỉ bạn xem được thư mục này.

1. Vào https://script.google.com, đăng nhập Google, bấm **New project** (Dự án mới).
2. Xoá hết code mẫu trong `Code.gs`, dán toàn bộ nội dung file [Code.gs](Code.gs) vào. Bấm biểu
   tượng lưu (Ctrl+S). Đặt tên project, ví dụ `Signora Collector`.
3. Bấm **Deploy → New deployment** (Triển khai → Tùy chọn triển khai mới).
   - Bấm bánh răng cạnh "Select type", chọn **Web app**.
   - *Execute as* (Thực thi với tư cách): **Me** (tôi).
   - *Who has access* (Người có quyền truy cập): **Anyone** (Bất kỳ ai).
   - Bấm **Deploy**.
4. Google hỏi quyền truy cập Drive: bấm **Authorize access**, chọn tài khoản. Nếu hiện
   "Google hasn't verified this app", bấm **Advanced → Go to Signora Collector (unsafe)** rồi **Allow**.
   Cảnh báo này xuất hiện vì script do bạn tự viết, chưa qua Google duyệt. Script chỉ tạo
   và ghi file trong thư mục Signora Collector data.
5. Copy **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`) và gửi cho người
   làm trang (hoặc tự dán vào `SUBMIT_URL` trong `index.html`).

Kiểm tra: mở Web app URL trên trình duyệt, thấy `{"ok":true,"service":"signora-collector",...}` là được.

## Lấy dữ liệu về

Trong Google Drive, mở thư mục **Signora Collector data**, chọn tất cả file, bấm **Download**.
Giải nén vào `hmi-asl-model-api/data/collected/` rồi chạy:

```powershell
python -m scripts.collector_data data/collected/ --predict
```

## Lưu ý

- "Anyone" nghĩa là ai có link đều *gửi* được dữ liệu vào, nhưng **không ai đọc** được thư mục
  của bạn. Link chỉ nằm trong trang thu dữ liệu.
- Sửa `Code.gs` sau khi đã deploy thì phải **Deploy → Manage deployments → Edit → Version: New
  version** để link cũ dùng code mới.
- Thu xong, có thể tắt bằng **Deploy → Manage deployments → Archive**.
