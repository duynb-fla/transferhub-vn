# Bảng đối chiếu đặc tả TransferHub I–XXIII

Tài liệu này ghi lại phạm vi gốc và trạng thái của bản nền tảng hiện tại. Mục nào ghi **có bản cơ bản** không có nghĩa là đã hoàn thiện đúng quy mô sản phẩm cuối cùng.

| Mục | Phạm vi yêu cầu | Trạng thái trong bản nền tảng |
|---|---|---|
| I | Website/game quản lý bóng đá, mô phỏng, sự nghiệp dài hạn, triển khai Internet | Có khung website chạy được; chưa phải game hoàn chỉnh |
| II | Dữ liệu cầu thủ, CLB, đội tuyển, giải đấu có thật; nguồn và thời điểm cập nhật; không bịa giá trị thực | Có danh sách định danh sơ bộ và nhãn chưa xác minh; bộ kết nối API cơ bản; chưa có kho dữ liệu toàn cầu |
| III | Hồ sơ cầu thủ chi tiết, vị trí ST/CF/SS/LW/RW/AM/LM/RM/CM/CDM/LB/LCB/RCB/RB/GK, vai trò, kỹ năng và lịch sử | Có tra cứu cầu thủ và vị trí tham khảo; có danh mục vai trò tiếng Việt để gán; phần lớn trường hồ sơ và kỹ năng còn chờ dữ liệu |
| IV | Học viện, danh sách cầu thủ trẻ có thật, trạng thái đào tạo, tốt nghiệp, đôn lên đội một | Có trang học viện và phân biệt các trạng thái; chưa kết nối dữ liệu đội trẻ |
| V | Quản lý CLB, đội chính/dự bị/đội trẻ, tài chính, nhân sự, sân và lịch sử | Có thông tin CLB, đội hình cơ bản, ngân sách mô phỏng; quản lý nhân sự và đội dự bị còn thiếu |
| VI | Quản lý đội tuyển quốc gia, triệu tập, đội hình, chiến thuật, lịch quốc tế | Có chọn đội tuyển, danh sách triệu tập mô phỏng và sơ đồ; chưa có lịch/vòng loại thật |
| VII | Tìm kiếm, lọc, mua/bán, đàm phán, lương, hợp đồng, cho mượn, kỳ chuyển nhượng, AI CLB | Có tìm kiếm, giao dịch mua/bán mô phỏng và ngân sách; chưa có đàm phán AI, hợp đồng đầy đủ, cho mượn và lịch kỳ chuyển nhượng |
| VIII | Trận đấu 2D có di chuyển, mô phỏng nhanh, điều khiển, thay người và chiến thuật | Có sân 2D, nút mô phỏng sự kiện và thống kê cơ bản; chưa có chuyển động vật lý, điều khiển thời gian thực hoặc mô phỏng chiến thuật sâu |
| IX | Thể lực, phong độ, chấn thương, thẻ phạt, treo giò và hồi phục | Chưa triển khai bộ máy ảnh hưởng liên trận |
| X | Các sơ đồ lịch sử/hiện đại, kéo thả, vai trò, pressing, tốc độ, độ rộng, cách phòng ngự | Có một số sơ đồ, phong cách và gán vai trò theo cầu thủ; kéo thả và toàn bộ tham số chiến thuật còn thiếu |
| XI | Chế độ sự nghiệp, tiếp tục ngày/tuần/trận, cập nhật tự động, dừng, tốc độ, lưu/tải, nhiều mùa | Có tiến ngày/tuần, dừng, chọn tốc độ, nhật ký và lưu/tải; mô phỏng tự động toàn mùa và AI dài hạn còn thiếu |
| XII | Nhiều giải đấu, lịch, bảng xếp hạng CLB/đội tuyển/cầu thủ | Có lịch và bảng điểm minh họa mô phỏng; chưa có dữ liệu giải đấu thật và hệ thống giải toàn cầu |
| XIII | Thống kê cầu thủ/thủ môn cập nhật sau trận | Có một số thống kê trận mô phỏng; chưa có hệ thống thống kê sự nghiệp đầy đủ |
| XIV | Sân vận động và nâng cấp sức chứa, mái, cỏ, đèn, VIP, y tế, huấn luyện | Có nâng cấp cơ sở vật chất và trừ ngân sách mô phỏng; chưa tính hiệu quả kinh tế chi tiết |
| XV | Nhân sự tuyển trạch với hồ sơ/năng lực/lương/nhiệm vụ | Có tạo nhiệm vụ theo quốc gia, vị trí, nhóm tuổi, ngân sách; chưa có hồ sơ nhân sự và thuật toán phát hiện cầu thủ |
| XVI | Giải thưởng dựa trên thành tích trò chơi | Có danh mục giải thưởng và nhãn phân biệt; chưa có thuật toán trao giải |
| XVII | Kho huyền thoại bóng đá nam toàn lịch sử, tìm kiếm/lọc, hồ sơ, thành tích, chuyển nhượng | Có danh sách khởi tạo giới hạn từ đặc tả; chưa phải kho toàn lịch sử và chưa có thống kê lịch sử xác minh |
| XVIII | Giao diện hiện đại, thích ứng, hình cầu thủ/CLB, sân trực quan, biểu đồ, hồ sơ và quản lý | Có giao diện thích ứng, sân 2D, bảng và biểu đồ; chưa có ảnh cầu thủ/logo có quyền sử dụng hoặc mô hình 3D |
| XIX | Node.js, Express.js, HTML/CSS/JS, API-Football, GitHub, Render; có thể dùng PostgreSQL/Three.js/WebSocket | Có Node.js, HTML/CSS/JS, máy chủ HTTP tích hợp API tùy chọn, cấu hình Render và lược đồ PostgreSQL đề xuất; hiện chưa dùng Express/PostgreSQL/Three.js/WebSocket |
| XX | Chia 6 giai đoạn phát triển theo đặc tả | Bản hiện tại đặt nền cho các giai đoạn đầu; chưa hoàn thành toàn bộ 6 giai đoạn |
| XXI | Kiểm tra mã nguồn hiện có, không phá tính năng, viết mã chạy được, kiểm thử, ZIP, hướng dẫn GitHub/Render | Không có mã nguồn cũ để kiểm tra; đã tạo dự án mới, kiểm tra cú pháp và điểm cuối; đã có hướng dẫn và gói ZIP |
| XXII | Tạo CLB toàn huyền thoại, logo/màu áo/sân/ngân sách/giải đấu, chiêu mộ, phiên bản đỉnh cao, đối đầu đội hiện đại, quản lý nhiều mùa | Có tạo CLB, biểu tượng, màu áo, sân, ngân sách, danh sách chiêu mộ, mua/bán mô phỏng và chọn phiên bản đỉnh cao; chưa có giải đấu riêng, AI đối thủ, hồ sơ Prime được kiểm chứng và hệ thống nhiều mùa hoàn chỉnh |
| XXIII | 100% giao diện, nút, thông báo, thống kê, trận đấu, hướng dẫn và nội dung hệ thống bằng tiếng Việt; tên riêng giữ nguyên | Có từ điển `vi.json`, nhãn UI tiếng Việt, định dạng `vi-VN`, ánh xạ một số trường API và kiểm tra tĩnh; cần quét giao diện động đầy đủ trước khi phát hành |

## Những bước còn cần để tiến tới sản phẩm cuối cùng

1. Nhận và kiểm tra mã nguồn gốc nếu người dùng đã có dự án; bản làm mới này chưa thể bảo toàn mã chưa được cung cấp.
2. Chốt nhà cung cấp dữ liệu, quyền sử dụng, gói dịch vụ và các giải đấu cụ thể; đồng bộ dữ liệu với nguồn và thời điểm cập nhật.
3. Chuyển bản lưu JSON sang PostgreSQL, thêm tài khoản, phân quyền, sao lưu, nhật ký thay đổi và kiểm soát truy cập.
4. Xây dựng bộ máy mô phỏng theo thuộc tính cầu thủ, vai trò, chiến thuật, thể lực, kỷ luật, chấn thương và AI đối thủ.
5. Bổ sung hệ thống mùa giải, giải đấu, lịch, bảng xếp hạng và giải thưởng hoàn chỉnh.
6. Phát triển kho huyền thoại nam có nguồn xác minh theo từng thời kỳ; chỉ số phiên bản đỉnh cao phải được ghi rõ là chỉ số trong trò chơi.
7. Nâng cấp phần sân 2D và hoạt ảnh, sau đó mới triển khai 3D/WebGL khi có tài sản hợp pháp.
8. Viết kiểm thử chức năng và kiểm thử bản địa hóa ở mọi màn hình, gồm lỗi hệ thống và dữ liệu API động.


## Bổ sung phiên bản 0.2.0 — lưu sự nghiệp theo tài khoản

| Hạng mục | Trạng thái trong mã nguồn | Điều kiện để hoạt động trên mạng |
|---|---|---|
| Đăng ký/đăng nhập | Đã tích hợp giao diện và Supabase Auth | Cần cấu hình Supabase và URL chuyển hướng |
| Lưu sự nghiệp theo tài khoản | Đã tích hợp phía trình duyệt và SQL RLS | Cần chạy tệp SQL và cấu hình Supabase |
| Tối đa 10 ô lưu mỗi tài khoản | Có kiểm tra giao diện và trigger cơ sở dữ liệu | Cần chạy SQL mới trên Supabase |
| Đồng bộ tự động | Có, sau khoảng chờ 2,5 giây sau thay đổi | Cần đăng nhập và đã mở một ô lưu đám mây |
| Sao lưu độc lập R2 | Đã có điểm cuối tải lên, liệt kê, khôi phục | Cần tạo bucket/token và cấu hình bốn biến R2 |
| Kiểm thử nhà cung cấp thật | Chưa thực hiện | Cần tài khoản/dự án của chủ sở hữu |
