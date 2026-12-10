# Thiết lập tài khoản và lưu sự nghiệp đám mây TransferHub

Tài liệu này cấu hình Supabase làm kho dữ liệu chính và Cloudflare R2 làm kho sao lưu độc lập tùy chọn. Không dùng `service_role` hoặc bí mật R2 trong trình duyệt hay GitHub.

## A. Tạo cơ sở dữ liệu Supabase

1. Tạo một dự án Supabase.
2. Mở **SQL Editor** trong bảng điều khiển dự án.
3. Mở tệp `database/supabase-auth-saves.sql` trong mã nguồn, sao chép toàn bộ và chạy một lần.
4. Vào **Project Settings → API Keys** (hoặc mục kết nối API tương ứng), sao chép **Project URL** và **Publishable key**. Khóa publishable/anon được phép đưa ra trình duyệt; tuyệt đối không dùng `service_role` hoặc secret key.
5. Trong **Authentication → URL Configuration**, thêm URL website Render vào danh sách URL chuyển hướng được phép. Khi phát triển cục bộ, có thể thêm `http://localhost:3000`.
6. Kiểm tra cấu hình xác nhận thư điện tử. Nếu bật xác nhận, người chơi cần mở thư xác nhận trước khi đăng nhập.

Tệp SQL tạo bảng `transferhub_saves`, bật Row Level Security và đặt chính sách để mỗi tài khoản chỉ xem, tạo, cập nhật, xóa các bản lưu của chính mình.

## B. Thêm biến môi trường vào Render

Trong dịch vụ Render → **Environment**, thêm:

- `SUPABASE_URL`: Project URL của Supabase.
- `SUPABASE_PUBLISHABLE_KEY`: Publishable key của Supabase (có thể dùng anon key cũ nếu dự án vẫn cung cấp khóa này).

Lưu thay đổi và triển khai lại. Sau khi website mở, vào **Chế độ sự nghiệp** hoặc **Cài đặt**; khung **Tài khoản người chơi** phải hiển thị biểu mẫu đăng nhập/tạo tài khoản.

Không đưa các khóa này vào GitHub. Publishable key được thiết kế để xuất hiện ở trình duyệt, nhưng an toàn chỉ khi bảng đã bật RLS và chính sách SQL đã chạy đúng.

## C. Tạo kho sao lưu Cloudflare R2 (tùy chọn)

1. Tạo một bucket R2 có tên, ví dụ `transferhub-backups`.
2. Tạo API token R2 với quyền đọc/ghi đối tượng trong đúng bucket đó; không cấp quyền rộng hơn cần thiết.
3. Ghi lại Account ID, Access Key ID và Secret Access Key ngay khi được hiển thị.
4. Trong Render → Environment, thêm:
   - `R2_ACCOUNT_ID`: Account ID của Cloudflare.
   - `R2_ACCESS_KEY_ID`: Access Key ID của token R2.
   - `R2_SECRET_ACCESS_KEY`: Secret Access Key của token R2.
   - `R2_BUCKET_NAME`: Tên bucket, ví dụ `transferhub-backups`.
5. Lưu và triển khai lại.

Các bí mật R2 chỉ nằm phía máy chủ. Ứng dụng xác minh phiên Supabase trước mỗi thao tác sao lưu/khôi phục và chỉ cho phép truy cập tiền tố `backups/<mã-người-dùng>/...` của chính tài khoản đó.

## D. Cách sử dụng trong game

1. Mở TransferHub, vào **Chế độ sự nghiệp** hoặc **Cài đặt**.
2. Tạo tài khoản bằng địa chỉ thư điện tử và mật khẩu; xác nhận thư nếu hệ thống yêu cầu.
3. Đăng nhập.
4. Đặt tên sự nghiệp rồi chọn **Lưu / cập nhật bản đang mở** để tạo ô lưu đầu tiên.
5. Sau khi đã có ô lưu, các thay đổi tiếp theo được tự động đồng bộ sau một khoảng chờ ngắn. Vẫn nên nhấn lưu thủ công sau những mốc quan trọng.
6. Dùng **Tạo ô lưu mới** để tạo bản riêng (tối đa 10 ô trong giao diện), **Tải** để tiếp tục một bản, và **Xóa** để bỏ bản không cần.
7. Khi đã cấu hình R2, máy chủ tạo tối đa một bản dự phòng tự động mỗi 24 giờ cho mỗi ô lưu; **Sao lưu ngay** có thể tạo bản bổ sung. Mỗi ô lưu giữ tối đa 30 phiên bản gần nhất để giới hạn dung lượng; bản cũ hơn sẽ được xóa sau khi tạo bản mới. Chọn **Khôi phục** ở danh sách bản dự phòng để đưa bản đó trở lại Supabase.

## E. Giới hạn và vận hành an toàn

- Supabase Free hiện giới hạn 500 MB cơ sở dữ liệu và có thể tạm dừng dự án nếu thiếu hoạt động trong khoảng một tuần. Khi dự án bị tạm dừng, dữ liệu vẫn được giữ; chủ dự án phải khôi phục dự án để dùng tiếp.
- Supabase Free không kèm sao lưu cơ sở dữ liệu tự động. R2 là lớp sao lưu ứng dụng bổ sung, không thay thế việc kiểm tra và tải bản sao độc lập định kỳ.
- Cloudflare R2 có hạn mức miễn phí theo dung lượng và số thao tác; vượt hạn mức có thể phát sinh phí. Dung lượng miễn phí không phải không giới hạn.
- Bản sao R2 được tạo khi người chơi lưu/đồng bộ hoặc bấm sao lưu; không phải tác vụ nền chạy nếu không có lượt truy cập. Máy chủ giới hạn một bản tự động mỗi 24 giờ và giữ tối đa 30 phiên bản cho mỗi ô lưu. Không được hiểu là mọi chỉnh sửa đều được sao lưu tức thời.
- Render Free có hệ thống tệp tạm thời; vì vậy không dùng `storage/saves` làm nơi lưu chính. Bản lưu trên Supabase không phụ thuộc ổ đĩa tạm của Render.
- Trước khi mở công khai, hãy thử tạo tài khoản thứ hai và xác nhận tài khoản thứ hai không thể đọc bản lưu của tài khoản thứ nhất.
- Không có dịch vụ miễn phí nào bảo đảm lưu trữ vĩnh viễn. Để giảm nguy cơ mất dữ liệu, hãy tải bản sao về máy riêng định kỳ và kiểm tra thao tác khôi phục.
