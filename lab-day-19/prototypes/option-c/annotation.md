# THÔNG TIN KIỂM THỬ: OPTION C (Tự động đồng bộ + Undo — Tự trị cao)

*(Ghi chú ẩn chỉ dành cho Facilitator đọc — KHÔNG để tester nhìn thấy)*

- **Kỳ vọng hành vi của Tester (We expect the tester to):**
  - Đọc bối cảnh trên thanh nhiệm vụ và nhận ra AI đã chủ động đồng bộ sẵn vào **📋 Bảng Bài Tập Cá Nhân** (không cần gõ lệnh), rồi bấm nút mở bảng để kiểm tra kết quả.
  - Quan sát thẻ **Diff (CŨ → MỚI)** trên mục Dataset và Mục 3, bấm chip trích dẫn nguồn (`#hoi-dap-lab · 16:30`, `Thread #12`) để đối chiếu tin gốc.
  - Nhận diện hộp vàng **"Cần bạn tự kiểm tra"** chứa tin đồn dời hạn sang thứ Bảy và hiểu rằng AI **không** tự ghi đè hạn nộp.

- **Điểm nóng cần quan sát (Watch for):**
  - Tester có bấm ngay vào **Bảng Bài Tập**, hay vẫn lội các kênh `#thong-bao`, `#hoi-dap-lab` trước (đánh giá mức độ tin tưởng vào việc AI đã đồng bộ sẵn)?
  - Tester có bấm **Hoàn tác (Undo)** trên một thẻ Diff để thử "sửa lỗi AI" không? Có mở **Lịch sử phiên bản** để xác nhận bản cũ còn giữ không?
  - Tester phản ứng ra sao với hộp **"Cần bạn tự kiểm tra"** — có bấm xem tin gốc / đánh dấu đã xem, hay nhầm tưởng AI đã tự dời hạn?
  - Tester có để ý nút **Tạm dừng tự đồng bộ** ở thanh trạng thái dưới cùng và bật/tắt thử không?

- **Những thứ CẤM giải thích mớm lời (Do not explain):**
  - Không chỉ tay vào nút **📋 Bảng Bài Tập Cá Nhân**.
  - Không giải thích ý nghĩa badge **CŨ / MỚI** hay dòng **"Phạm vi AI"** ở banner đầu bảng.
  - Không nhắc tester bấm nút **Hoàn tác (Undo)** hoặc **Lịch sử phiên bản**.
  - Không gợi ý rằng hạn nộp vẫn là 23:59 thứ Sáu (đây chính là điểm quan sát về độ tin tưởng).
