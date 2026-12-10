# TransferHub — Nền tảng quản lý bóng đá tiếng Việt

Bản nền tảng chạy được được xây dựng dựa trên đặc tả TransferHub I–XXII và yêu cầu bổ sung XXIII. Mục tiêu thiết kế là giữ nguyên phạm vi tính năng mong muốn, đồng thời phân biệt rõ phần đã có trong bản này với phần cần tiếp tục xây dựng.

## 1. Chạy trên máy tính

Yêu cầu: Node.js 20 trở lên.

```bash
cd transferhub
npm install
npm start
```

Mở trình duyệt tại `http://localhost:3000`. Trên Windows, có thể nhấp đúp `CHAY_TRANSFERHUB.bat` để mở máy chủ và trình duyệt.

Máy chủ Node.js cung cấp giao diện tĩnh và các điểm cuối dữ liệu. Gói `@aws-sdk/client-s3` được dùng phía máy chủ khi bật sao lưu Cloudflare R2. Thư viện Supabase JS được nạp từ CDN chính thức; khóa publishable được phép công khai, còn khóa bí mật R2 chỉ nằm phía máy chủ.

## 2. Những gì đã có trong bản này

- Giao diện quản trị nhiều mục, tương thích màn hình máy tính và điện thoại.
- Giao diện và nhãn chức năng bằng tiếng Việt; tên riêng cầu thủ, câu lạc bộ và giải thưởng được giữ nguyên.
- Danh sách định danh sơ bộ của một số cầu thủ có thật được nêu trong đặc tả. Ảnh, ngày sinh, đội hiện tại và thống kê được đánh dấu chưa xác minh thay vì tự tạo.
- Quản lý thông tin câu lạc bộ trong bản lưu sự nghiệp.
- Khu vực đội tuyển quốc gia và danh sách triệu tập mô phỏng.
- Tìm kiếm danh sách cầu thủ, thêm/bỏ khỏi đội hình.
- Thị trường chuyển nhượng mô phỏng; phí và tiền lương được gắn nhãn là con số trong trò chơi, không phải giá trị ngoài đời.
- Bố trí sân 2D theo các sơ đồ phổ biến, lưu lối chơi.
- Mô phỏng trận đấu theo từng sự kiện, có tỷ số, phút thi đấu và một số thống kê mô phỏng.
- Lịch, kết quả và bảng điểm sự nghiệp mô phỏng.
- Tiến thời gian sự nghiệp, tạm dừng, tốc độ thời gian và lưu cục bộ trên thiết bị.
- Đăng ký/đăng nhập Supabase Auth; tối đa 10 ô lưu sự nghiệp riêng cho mỗi tài khoản.
- Lưu và tự động đồng bộ sự nghiệp lên Supabase sau thay đổi (khi đã đăng nhập và tạo ô lưu).
- Tích hợp sao lưu/khôi phục Cloudflare R2 tùy chọn, có xác thực tài khoản ở máy chủ.
- Khu vực học viện, tuyển trạch, sân vận động, tài chính và giải thưởng.
- Tạo câu lạc bộ toàn huyền thoại, chọn màu áo/sân/giải/ngân sách và chiêu mộ cầu thủ huyền thoại trong danh sách sơ bộ.
- Điểm cuối tích hợp API-Football/API-Sports qua khóa môi trường phía máy chủ.
- Từ điển ngôn ngữ `locales/vi.json` và kiểm tra tĩnh các nhãn tiếng Việt thường gặp.

## 3. Điều chưa được hoàn thiện — không coi là tính năng đã chạy

Bản này **chưa phải trò chơi hoàn chỉnh theo toàn bộ đặc tả**. Những hạng mục cần phát triển tiếp:

1. Cấu hình dự án Supabase và Cloudflare R2 thực tế, kiểm thử đăng ký/xác nhận thư điện tử/đăng nhập, khôi phục bản sao và vận hành nhiều người chơi trước khi công bố chính thức.
2. Đồng bộ đầy đủ dữ liệu thật về giải đấu, câu lạc bộ, cầu thủ, đội hình, lịch, thống kê, ảnh, lịch sử chuyển nhượng và hồ sơ học viện. Danh sách có sẵn chỉ là định danh khởi tạo; chưa phải cơ sở dữ liệu bóng đá toàn cầu.
3. Kiểm tra giấy phép sử dụng dữ liệu, ảnh cầu thủ, logo, tên giải đấu, huy hiệu và quyền lưu trữ/hiển thị của từng nhà cung cấp.
4. Hoàn thiện bộ máy mô phỏng trận đấu có chiến thuật, vai trò, thể lực, chấn thương, thẻ phạt, treo giò, thay người, AI và diễn biến có chiều sâu.
5. Mô hình cầu thủ 3D/WebGL, hoạt ảnh, chuyển động vật lý và điều khiển trực tiếp trong trận.
6. Lịch giải đấu đầy đủ, mô phỏng toàn bộ vòng đấu, bảng xếp hạng chính thức theo cấu hình giải và hệ thống nhiều mùa thực sự.
7. AI chuyển nhượng của câu lạc bộ đối thủ, đàm phán hợp đồng, cho mượn, hết hạn hợp đồng và giải nghệ.
8. Học viện có dữ liệu cầu thủ trẻ xác minh, tiến trình huấn luyện và khả năng đôn lên đội một.
9. Tuyển trạch có nhân sự, năng lực đánh giá và nguồn dữ liệu thực tế.
10. Hệ thống huyền thoại nam toàn lịch sử có hồ sơ và thành tích được kiểm chứng; phiên bản đỉnh cao và chỉ số cân bằng phải được phân biệt là mô phỏng.
11. Chế độ câu lạc bộ toàn huyền thoại hoàn chỉnh với giải đấu, mùa giải, tài chính, hợp đồng và đối đầu đội hình hiện đại đã đồng bộ.
12. Kiểm thử trình duyệt toàn diện, kiểm tra trực quan và quét mọi chuỗi trả về từ API nhằm chứng minh không còn tiếng Anh trong các tình huống thực tế.

## 4. Tài khoản và lưu trữ sự nghiệp

Để bật đăng ký/đăng nhập và lưu đám mây, hãy làm theo `database/HUONG-DAN-SUPABASE-R2.md`, chạy `database/supabase-auth-saves.sql`, rồi cấu hình `SUPABASE_URL` và `SUPABASE_PUBLISHABLE_KEY` trên Render. R2 là lớp sao lưu tùy chọn, cần thêm bốn biến `R2_*`. Không đưa khóa bí mật R2 hoặc khóa `service_role` lên GitHub.

Mặc định ứng dụng lưu trên Supabase khi người chơi đã đăng nhập và đã tạo/chọn ô lưu. Các thay đổi tiếp theo được đồng bộ trễ khoảng 2,5 giây. Sao lưu R2 tự động được máy chủ giới hạn tối đa một lần mỗi 24 giờ cho mỗi ô lưu; người chơi cũng có thể bấm sao lưu thủ công. Mỗi ô lưu giữ tối đa 30 phiên bản R2 gần nhất để hạn chế tăng dung lượng. Đây không phải cơ chế sao lưu nền chạy khi game hoàn toàn không có hoạt động.

## 5. Kết nối API-Football / API-Sports

Không đặt khóa trong mã nguồn trình duyệt, GitHub hoặc tệp công khai. Tạo biến môi trường phía máy chủ:

```bash
API_FOOTBALL_KEY=khóa_của_bạn
```

Khi chạy tại máy cá nhân, sao chép `.env.example` thành `.env` rồi điền khóa; máy chủ sẽ tự đọc tệp `.env` cục bộ. Tệp `.env` đã được đưa vào danh sách loại trừ của Git.

Các điểm cuối tích hợp có sẵn:

- `GET /api/provider/status`
- `GET /api/provider/leagues?season=2026`
- `GET /api/provider/teams?league=ID_GIAI&season=2026`
- `GET /api/provider/players?team=ID_CLB&season=2026&page=1`

Những điểm cuối này chỉ là bộ kết nối nền tảng. Độ bao phủ giải đấu, hạn mức gọi, trường dữ liệu, điều khoản lưu trữ và quyền sử dụng phải được xác minh theo gói dịch vụ thực tế. Không có khóa API thì ứng dụng không giả lập phản hồi như dữ liệu thật.

Tên cầu thủ, câu lạc bộ và giải đấu từ API được giữ nguyên như tên riêng. Các trường phân loại vị trí được ánh xạ sang tiếng Việt ở máy chủ. Khi mở rộng, mọi trạng thái, sự kiện, thông báo lỗi và nhãn chuyên môn cần được ánh xạ qua từ điển tiếng Việt trước khi gửi ra giao diện.

## 6. Kiểm tra bản địa hóa

```bash
npm run check:vi
```

Đây là bước kiểm tra tĩnh cơ bản đối với từ điển bắt buộc và một số nhãn thường gặp. Nó không chứng minh toàn bộ nội dung động đã được Việt hóa. Trước khi phát hành, cần bổ sung kiểm thử trình duyệt cho tất cả trang, hộp thoại, lỗi máy chủ, dữ liệu API, thông báo, biểu đồ và tình huống không có dữ liệu.

## 7. Đưa mã nguồn lên GitHub

1. Tạo kho mã nguồn mới trên GitHub.
2. Giải nén thư mục dự án và mở cửa sổ dòng lệnh trong thư mục `transferhub`.
3. Chạy:

```bash
git init
git add .
git commit -m "Tao nen tang TransferHub tieng Viet"
git branch -M main
git remote add origin https://github.com/TAI-KHOAN/TEN-KHO.git
git push -u origin main
```

Thay địa chỉ kho mã nguồn bằng kho của bạn. Không đưa khóa API hoặc dữ liệu cá nhân vào kho công khai.

## 8. Triển khai trên Render

Dự án có tệp `render.yaml` để thiết lập dịch vụ web Node.js.

- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/api/status`
- Biến môi trường bắt buộc để bật tài khoản: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`.
- Biến môi trường tùy chọn: `API_FOOTBALL_KEY`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`.
- Chỉ thêm khóa bí mật R2 trong phần Environment của Render, tuyệt đối không tải lên GitHub.

Không dùng ổ đĩa tạm của Render làm nơi lưu chính. Khi cấu hình Supabase, bản lưu sẽ nằm trong PostgreSQL ngoài Render và được phân quyền theo người dùng. R2 là lớp sao lưu tùy chọn; cần cấu hình bucket và khóa để bật khôi phục bản dự phòng.

## 7A. Chia sẻ website công khai bằng liên kết

Xem hướng dẫn chi tiết tại [HUONG-DAN-DUA-TRANSFERHUB-LEN-WEB.md](HUONG-DAN-DUA-TRANSFERHUB-LEN-WEB.md). Sau khi đưa mã nguồn lên GitHub và tạo dịch vụ trên Render, Render sẽ cấp một địa chỉ HTTPS để chia sẻ. Khi Supabase đã cấu hình, mỗi người có thể tạo tài khoản và giữ sự nghiệp riêng. Phiên bản này chưa có phòng chơi chung hoặc đồng bộ trận đấu nhiều người theo thời gian thực.

## 8. Công nghệ và cấu trúc

- Node.js: máy chủ HTTP và các điểm cuối API.
- HTML/CSS/JavaScript: giao diện thích ứng.
- Supabase Auth + PostgreSQL: tài khoản và dữ liệu sự nghiệp khi đã cấu hình.
- Cloudflare R2: kho sao lưu ngoài tùy chọn.
- JSON: danh sách định danh sơ bộ, từ điển tiếng Việt và dữ liệu bản lưu.
- API-Football/API-Sports: bộ kết nối tùy chọn, khóa chỉ nằm ở máy chủ.

## 9. Nguyên tắc dữ liệu

- Không tạo cầu thủ giả để lấp danh sách.
- Không tự bịa số liệu thống kê hoặc giá trị chuyển nhượng ngoài đời.
- Không có ảnh thì ghi rõ chưa có ảnh.
- Dữ liệu mô phỏng phải được gắn nhãn mô phỏng.
- Không tuyên bố dữ liệu trực tiếp/thời gian thực khi nguồn không hỗ trợ.
- Tên riêng được giữ nguyên, phần giải thích và giao diện dùng tiếng Việt.
