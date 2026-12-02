# Chặng 2 · Lựa Chọn Ba Solution Options Đối Lập *(20 phút)*

## 1. Kế thừa từ Solution Parking Lot Ngày 17
Từ 5 hướng giải quyết đã lưu trong [01-problem-hypothesis.md](../01-problem-hypothesis.md#L97-L105), nhóm chọn 3 cơ chế đối lập rõ rệt trên phổ tự trị Người – AI:
- **Option A (Tự trị thấp — Pull / User-Led):** Kế thừa Ý tưởng #2 — *Lệnh tra cứu nhanh `/tim-bai` trên Discord*.
- **Option B (Tự trị trung bình — Digest & Co-Selection):** Kế thừa Ý tưởng #1 — *Bản tóm tắt cuối ngày lúc 21:00 qua DM kèm xem trước và chọn lưu*.
- **Option C (Tự trị cao — Autonomous Sync & Alert):** Kế thừa Ý tưởng #3 — *AI tự phát hiện bản sửa đề/dataset mới trong thread, tự động đồng bộ vào Bảng Bài Tập Cá Nhân và đẩy cảnh báo thay đổi (có Hoàn tác)*.

---

## 2. Bản Hợp Đồng So Sánh (Comparison Contract)

### 🔒 Những thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants)

| Thành phần giữ nguyên | Quyết định thống nhất chung cho cả 3 Option (A / B / C) |
| :--- | :--- |
| **Target User** | Học viên lớp AI.20K sử dụng server Discord lớp, thường bận ban ngày (đã tắt bớt thông báo kênh chung) và ngồi làm bài tập vào buổi tối. |
| **Situation** | **21:00 tối thứ Năm**, học viên mở laptop làm bài *Lab Tuần 4* (hạn nộp `23:59 thứ Sáu`) sau khi ban ngày chỉ kịp lướt qua thông báo trên điện thoại. |
| **Task** | Xác định đúng **link dataset bản đã sửa lỗi**, kiểm tra **mục yêu cầu vừa được Labcoach chỉnh sửa trong thread**, và xác nhận **hạn nộp chính xác** để bắt đầu làm bài. |
| **Desired Outcome** | Mở được đúng bộ tài liệu bản mới nhất + nắm rõ phần đề vừa sửa + chốt đúng hạn nộp trong **< 1 phút**, không phải lội lại các kênh chat hay nhắn hỏi bạn. |
| **Content / Data Fixture *(dùng chung 100%)*** | Bộ 6 tin nhắn mẫu trong ngày trên 3 kênh Discord (`#thong-bao`, `#hoi-dap-lab`, `#chat-buoi-hoc`): <br>1. `09:00 #thong-bao` — Labcoach đăng đề Lab Tuần 4 + link `dataset_v1.csv` + hạn nộp `23:59 thứ Sáu`. <br>2. `14:20 #thong-bao (thread bình luận #12)` — Labcoach sửa yêu cầu mục 3: *"Đổi cột phân tích sang dữ liệu sau lọc nhiễu"*. <br>3. `16:05 #hoi-dap-lab` — 1 học viên báo lỗi `dataset_v1.csv` bị thiếu cột. <br>4. `16:30 #hoi-dap-lab` — Labcoach gửi link Google Drive `dataset_v2_fixed.csv`. <br>5. `18:10 #chat-buoi-hoc` — 15 tin nhắn thảo luận nhiễu + 1 bạn hỏi *"hình như dời hạn sang thứ Bảy?"* *(chưa có TA xác nhận — dùng để test hiển thị độ bất định)*. <br>6. `19:00 #chat-buoi-hoc` — Link slide ôn tập buổi tối. |

### 🔀 Những thành tố BẮT BUỘC PHẢI KHÁC BIỆT (30% Variables across A / B / C)

| Tiêu chí phân kỳ | Option A *(Tự trị thấp — User-Led / Pull)* | Option B *(Tự trị trung bình — Digest & Review)* | Option C *(Tự trị cao — Auto-Sync & Alert)* |
| :--- | :--- | :--- | :--- |
| **Solution Mechanism** | **Tra cứu theo lệnh `/tim-bai`:** AI im lặng hoàn toàn cho đến khi học viên gõ lệnh/chọn bài lab cần tìm, AI mới quét và trả bảng kết quả tạm thời. | **Bản tóm tắt cuối ngày 21:00 qua DM + Duyệt lưu:** AI tự gom thay đổi trong ngày gửi 1 bản nháp vào DM lúc 21:00 để học viên xem trước, tích chọn mục cần giữ vào danh sách làm bài. | **Tự động đồng bộ "Bảng Bài Tập Cá Nhân" + Cảnh báo ghi đè:** Ngay khi có bản sửa đề/dataset v2 trong thread, AI tự thay link cũ bằng link mới trong danh sách bài tập của học viên và ghim cảnh báo thay đổi (diff). |
| **User Action** | Chủ động mở Discord, gõ `/tim-bai lab-tuan-4` (hoặc chọn chip tên bài), tự đọc kết quả và bấm mở link gốc. | Mở DM lúc 21:00, rà qua bản tóm tắt, bấm **Lưu vào việc cần làm**, **Chỉnh sửa** hoặc **Bỏ qua**. | Mở bảng bài tập đã cập nhật sẵn để làm ngay; xem cảnh báo diff, bấm **Hoàn tác / Xem bản cũ** nếu thấy AI cập nhật sai. |
| **AI Action** | Chỉ chạy khi được gọi: lọc 3 kênh + thread, tách link mới nhất & bình luận sửa đề, gắn link tin gốc và cảnh báo tin chưa xác thực. | Tự động chạy lúc 21:00: tổng hợp tài liệu + bản sửa + deadline trong ngày thành bản nháp có phân loại độ tin cậy, chờ người dùng xác nhận lưu. | Chạy nền theo sự kiện: phát hiện bản v2/sửa đề từ Labcoach trong thread → tự động cập nhật bảng bài tập + đẩy 1 thông báo thay đổi quan trọng. |
| **Trigger** | **Người dùng chủ động gọi** (gõ lệnh `/tim-bai` hoặc bấm nút tra cứu). | **Theo lịch cố định 21:00 mỗi tối** (AI chủ động gửi bản nháp, chờ duyệt). | **Theo sự kiện phát sinh trong ngày** (AI tự phát hiện tin sửa đề/dataset mới từ Labcoach và tự cập nhật). |
| **Primary Trade-off** | **Mạnh:** 0% spam, toàn quyền kiểm soát. <br>**Đánh đổi:** Học viên phải tự nhớ để đi hỏi — nếu không biết đề vừa bị sửa thì sẽ không gõ lệnh kiểm tra. | **Mạnh:** Không sót thay đổi trong ngày mà vẫn gọn 1 lần/ngày, được duyệt trước khi lưu. <br>**Đánh đổi:** Phải đợi tới 21:00 (trễ nếu làm bài sớm) và thêm 1 bước đọc duyệt DM. | **Mạnh:** Luôn có bản mới nhất ngay lập tức kể cả khi tắt thông báo kênh chung, tốn ít thao tác nhất. <br>**Đánh đổi:** Rủi ro AI tự ghi đè nhầm bản/nhầm nguồn gây khó chịu nếu không có Undo rõ ràng. |

---

## 3. Distance Check (Kiểm tra khoảng cách giải pháp)
- **Option A khác Option B ở chỗ:** Ở Option A, AI hoàn toàn thụ động và chỉ truy xuất thông tin khi học viên tự chủ động ra lệnh; còn ở Option B, AI chủ động tổng hợp sẵn theo lịch cuối ngày và trình bản nháp để học viên rà duyệt, chọn lưu.
- **Option B khác Option C ở chỗ:** Ở Option B, AI chỉ dừng ở mức gửi bản tóm tắt gợi ý và chờ con người quyết định có lưu vào danh sách làm bài hay không; còn ở Option C, AI tự động thay đổi/đồng bộ trực tiếp dữ liệu bài tập theo sự kiện phát sinh và chuyển con người sang vai trò giám sát, hoàn tác.
- **Option A khác Option C ở chỗ:** Option A trao 100% quyền khởi phát và hành động cho người dùng (pull theo yêu cầu), trong khi Option C trao quyền phát hiện ngữ cảnh và tự động cập nhật dữ liệu nền cho AI (push & auto-sync kèm cơ chế khôi phục).

---

> **GATE 2 — Meaningful Options:** ĐẠT *(cùng 1 User, 1 Situation, 1 Task, 1 Data Fixture; đối lập rõ 3 cơ chế trên phổ tự trị Thấp → Trung bình → Cao)*.
