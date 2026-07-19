# Spec: Ứng dụng cung hoàng đạo và vận may

**Status:** approved

## Goal
Xây dựng một web responsive cho phép người dùng nhập ngày/tháng sinh để nhận diện một trong 12 cung hoàng đạo phương Tây và xem luận giải vận may mang tính giải trí/tham khảo. Người dùng có thể lưu hồ sơ và xem lại lịch sử các lần tra cứu.

## Requirements
- WHEN người dùng nhập ngày và tháng hợp lệ THEN hệ thống xác định đúng cung theo bảng 12 cung phương Tây đã cấu hình.
- WHEN người dùng hoàn tất tra cứu THEN hệ thống hiển thị tên/biểu tượng cung, khoảng ngày, mô tả ngắn và các mục: tình cảm, công việc, tài chính, sức khỏe, con số may mắn, màu may mắn.
- WHEN người dùng xem nội dung THEN giao diện hiển thị rõ đây là nội dung giải trí/tham khảo, không phải tư vấn y tế, tài chính hoặc cam kết dự đoán tương lai.
- WHEN ngày/tháng thiếu hoặc không hợp lệ THEN hệ thống chỉ rõ lỗi và không tạo kết quả/lịch sử sai.
- WHEN người dùng chọn lưu hồ sơ THEN hệ thống lưu tên tùy chọn và ngày/tháng sinh, đồng thời cho phép sử dụng lại hồ sơ để tra cứu.
- WHEN người dùng thực hiện tra cứu từ hồ sơ hoặc form THEN hệ thống lưu một bản ghi lịch sử gồm thời điểm, hồ sơ/ngày sinh và kết quả đã hiển thị.
- WHEN người dùng mở lịch sử THEN hệ thống hiển thị các lần tra cứu theo thứ tự mới nhất, cho phép mở lại và xóa từng bản ghi.
- WHEN người dùng xóa hồ sơ hoặc lịch sử THEN dữ liệu tương ứng không còn xuất hiện trong giao diện.
- WHEN người dùng sử dụng màn hình nhỏ THEN các chức năng chính vẫn dùng được mà không cần cuộn ngang.

## Out of scope
- Không tính lá số đầy đủ, giờ sinh, nơi sinh, cung mọc, bản đồ sao hoặc tử vi phương Đông.
- Không dùng dữ liệu thời tiết, thiên văn thời gian thực hay AI để đưa ra dự đoán cá nhân hóa trong MVP.
- Không có đăng nhập, đồng bộ đa thiết bị, thông báo hằng ngày, thanh toán hoặc mạng xã hội trong MVP.
- Không trình bày kết quả như lời khuyên chuyên môn hay lời tiên tri chắc chắn.

## Research notes
- Dùng hệ 12 cung hoàng đạo phương Tây/tropical phổ biến; các khoảng ngày là quy ước gần đúng, nên cấu hình tập trung một nơi để dễ điều chỉnh.
- Ngày sinh gắn với một cá nhân có thể là dữ liệu cá nhân; nên chỉ thu thập trường cần thiết, thông báo mục đích lưu trữ và ưu tiên lưu cục bộ ở MVP nếu chưa có nhu cầu tài khoản.
- Nguồn tham khảo: [Time về 12 cung phương Tây](https://time.com/5315377/where-do-zodiac-signs-come-from/), [Data Protection Commission về dữ liệu cá nhân](https://www.dataprotection.ie/en/dpc-guidance/what-is-personal-data).

## Acceptance criteria
- [ ] Có form ngày/tháng sinh, kiểm tra lỗi và kết quả cho đủ 12 cung.
- [ ] Kết quả có đủ 4 lĩnh vực vận may, số/màu may mắn và disclaimer giải trí.
- [ ] Có tạo/chọn/xóa hồ sơ và lưu/xem/mở lại/xóa lịch sử.
- [ ] Dữ liệu nhập và lịch sử được lưu theo lựa chọn đã chốt (local-only hoặc backend).
- [ ] Giao diện responsive và có kiểm thử các biên ngày chuyển cung cùng ngày không hợp lệ.

## Open decisions
- Cách lưu MVP: local-only trên trình duyệt (đơn giản, riêng tư hơn) hay backend có tài khoản (đồng bộ đa thiết bị, nhưng cần thêm auth/database).
- Ngôn ngữ giao diện: mặc định tiếng Việt; có cần chuẩn bị i18n ngay từ đầu không.
- Nội dung vận may: bộ nội dung tĩnh viết sẵn theo cung/ngày, hay sinh theo ngày hiện tại để mỗi ngày có kết quả mới.
