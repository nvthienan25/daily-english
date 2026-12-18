# Daily English 3.2 — đồng bộ widget và Excel

- Giữ nguyên lịch, thứ tự kho từ, cache và Rounded Glass của 3.1. Chủ Nhật ôn tuần, ngày 24 ôn tháng, ngày 25 kiểm tra; không thêm từ mới những ngày này.
- Để nâng cấp, thay nội dung script cũ trong Scriptable bằng Daily-English-3.2.js, giữ nguyên tên script, tham số left/right và hình nền. Xem trước không ghi lịch sử.
- Nhật ký hiển thị được ghi trên iPhone khi Scriptable thực sự chạy ở chế độ widget. iOS quyết định khi nào widget được vẽ trên màn hình; đây không phải bằng chứng người dùng đã nhìn thấy hay thuộc từ.
- Excel: tím = ngày theo lịch; xanh = có bản ghi widget tạo hoặc người dùng đã xác nhận hiển thị; vàng = đã đến lịch nhưng chưa có bằng chứng; xám = chưa đến lịch.
- Nhật ký cá nhân **không** được lưu vào repo từ vựng công khai.

## Kết nối riêng tư một lần

1. Dùng repo **private** đã tạo tên `-daily-english-history` (có dấu gạch ngang ở đầu) thuộc tài khoản GitHub nvthienan25 và có README. Cấp quyền truy cập đúng repo này cho kết nối GitHub của ChatGPT.
2. Trong GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens, tạo token giới hạn đúng repo lịch sử riêng tư, quyền **Contents: Read and write**, Metadata: Read (tự động), chọn hạn phù hợp. Không chia sẻ token, không dán vào mã hay chat.
3. Trên iPhone mở script trong Scriptable, Run → Kết nối GitHub riêng tư → dán token vào ô bảo mật. Token chỉ lưu bằng Keychain, không lưu vào file.
4. Mở widget. Khi cần, Run → Đồng bộ GitHub ngay. Script giữ lịch sử cục bộ ngay cả khi ngoại tuyến, tự thử đồng bộ lại khi chạy; iOS quyết định tần suất chạy. Khi token hết hạn, dùng token mới.
5. Tác vụ cập nhật Excel dùng file display-history.json từ repo riêng tư (sau khi kiểm tra quyền/visibility); nếu thiếu nguồn, không suy đoán trạng thái. Lịch cập nhật Excel chạy theo tác vụ hằng ngày, không phải thời gian thực.

## Schema
`display-history.json` có dạng `{"schema":1,"records":{}}`. Mỗi key là ngày ISO (America/Chicago); giá trị gồm day (STT nguyên dương), word (từ chuẩn), event ("widget-generated"). Mã đồng bộ kiểm tra ngày, từ, STT và tính riêng tư, không ghi token, bài kiểm tra hay ví dụ vào nhật ký.

`node sync-journal-v3.mjs input.xlsx vocabulary.json output.xlsx YYYY-MM-DD [display-history.json]` (yêu cầu @oai/artifact-tool). Chỉ thay workbook riêng tư đúng phiên bản được phép; không upload workbook lên GitHub.
