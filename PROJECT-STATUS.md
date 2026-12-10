# Trạng thái dự án TransferHub

Phiên bản mã nguồn: **0.2.0**.

## Đã được bổ sung trong bản này

- Khung đăng ký/đăng nhập bằng Supabase Auth.
- Bảng lưu sự nghiệp `transferhub_saves` sử dụng `auth.users`, Row Level Security, chính sách quyền theo người chơi và giới hạn 10 ô lưu/tài khoản bằng trigger.
- Đồng bộ bản lưu lên Supabase; tải lại và xóa ô lưu của chính tài khoản.
- Tự động đồng bộ sau thay đổi khi đã đăng nhập và có ô lưu đang mở.
- Tích hợp sao lưu/khôi phục trên Cloudflare R2 qua máy chủ; máy chủ xác minh phiên Supabase trước khi truy cập đối tượng theo thư mục người dùng, giới hạn sao lưu tự động một lần/24 giờ và giữ tối đa 30 phiên bản mỗi ô lưu.
- Tệp SQL, mẫu biến môi trường và hướng dẫn cấu hình Supabase/R2.
- Kiểm tra cú pháp Node.js, kiểm tra bản địa hóa và kiểm thử điểm cuối cơ bản đã chạy đạt trong môi trường cục bộ.

## Chưa thể xác minh tại thời điểm đóng gói

- Chưa có dự án Supabase thật hoặc URL/khóa công khai do chủ dự án cung cấp.
- Chưa có bucket R2 hoặc khóa truy cập R2.
- Chưa thể kiểm thử luồng xác nhận email, đăng nhập thật, chính sách RLS trên môi trường bên ngoài hoặc sao lưu/khôi phục R2.
- Lệnh cài đặt npm trên môi trường đóng gói đã hết thời gian chờ; vì vậy chưa kiểm tra lệnh gọi SDK R2 trực tiếp. Render sẽ cài phụ thuộc khi triển khai.
- Chưa có kiểm thử giao diện trình duyệt toàn diện.

## Lưu ý vận hành

Supabase Free có thể tạm dừng khi thiếu hoạt động và không kèm sao lưu cơ sở dữ liệu tự động. Cloudflare R2 có hạn mức miễn phí, không phải dung lượng vô hạn. Bản sao R2 hiện được tạo khi có hoạt động lưu hoặc yêu cầu sao lưu thủ công, không phải tác vụ nền độc lập. Người vận hành nên tải bản sao dự phòng định kỳ và thử khôi phục.
