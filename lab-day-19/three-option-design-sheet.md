# Three-Option Design Sheet — Lab Ngày 19 (`LeThaiDuong`)

> Tài liệu hợp nhất **Insight Summary Ngày 17** và **Chặng 1 – Chặng 2 – Chặng 3** của nhóm `LeThaiDuong`.

---

## PHẦN 0 · INSIGHT SUMMARY NGÀY 17 *(Đầu vào chính)*

### Ba Insight cốt lõi kèm bằng chứng nguyên văn
1. **Insight 1 — Link tài liệu & bản sửa đề trong bình luận/thread mới là điểm đau lớn nhất, không phải lịch học (`P01`):**
   - **Facts:** Tối thứ Năm (~21:00), `P01` chạy code báo lỗi dữ liệu nên phải mở Discord lục link Google Drive dataset đã sửa của Labcoach. Tuần trước đó, `P01` làm gần 2 tiếng theo file đề cũ vì sót bình luận sửa đề dưới bài thông báo → sửa gấp gần 1 tiếng, suýt trễ deadline 23:59. So sánh 3 luồng: **link tài liệu** đau nhất > **hạn nộp** > **lịch học** (nhẹ nhất, ổn định).
   - **Exact quote (`P01`):** *"Nhiều hôm tìm tài liệu còn lâu hơn ngồi học nó, cảm giác như Discord giống như các dòng chat trôi tuột đi mất chứ không phải là chỗ để lưu tài liệu học tập."*
2. **Insight 2 — Lệch pha thời điểm nhận tin & bẫy "tắt thông báo chống spam" (`P03`):**
   - **Facts:** Lúc giảng viên/TA gửi tin, `P03` thường đang ở ngoài đường/bận nên chỉ lướt trên điện thoại. Workaround (Zalo *"Cloud của tôi"*, chụp màn hình, thả emoji) đều gãy sau vài ngày. Đặc biệt, `P03` chủ động tắt thông báo kênh chat chung vì sợ spam → bỏ sót bản bổ sung Labcoach gửi trong thread.
   - **Exact quote (`P03`):** *"Đa số lúc giảng viên hoặc TA gửi tin nhắn thì mình đang ở ngoài đường hoặc bận việc khác, chỉ lướt thông báo trên điện thoại rồi tự nhủ 'tối về mở máy tính xem sau'... mình còn tắt bớt thông báo ở mấy kênh chat chung vì lớp nhắn nhiều quá sợ bị spam, nên nhiều khi TA gửi bổ sung trong thread thảo luận là mình không hề biết có bản mới."*
3. **Insight 3 — Nỗi lo "đúng bản mới nhất & đúng chuẩn đầu ra" tập trung lúc làm và đóng gói nộp bài (`P01`, `P02`):**
   - **Facts:** `P02` (lúc 16:00, còn 8 tiếng tới 0h) khựng lại ở bước đóng gói bài nộp vì phân vân định dạng nộp và độ sâu nội dung; cộng hưởng với rủi ro làm nhầm bản đề/dataset cũ (`P01`).
   - **Exact quote (`P02`):** *"Mình bắt đầu thấy không chắc đúng ở bước đóng gói bài để nộp — cụ thể là lúc mình quay lại đối chiếu bài mình vừa làm với phần yêu cầu đầu ra của đề."*

### Kết luận giả thuyết Ngày 17 & Ẩn số còn lại
- **Kết luận:** Pain A (nhiễu & trôi tin) và Pain B (không lưu kịp lúc đọc) cùng tồn tại và khuếch đại nhau ở thread/bình luận. Thu hẹp phạm vi: bỏ trọng tâm *lịch học*, tập trung vào **link tài liệu + bản sửa đề mới nhất + hạn nộp tương ứng**.
- **Ẩn số còn lại:** Mức độ tự trị nào của AI (chủ động tra cứu / duyệt bản tóm tắt cuối ngày / tự động đồng bộ có hoàn tác) giúp học viên thao tác hiệu quả, tin tưởng mà không thấy bị spam hay mất kiểm soát?

---

## CHẶNG 1 · KHOÁ HYPOTHESIS PROBLEM *(GATE 1)*

- **Hypothesis Problem (5 thành tố):**
  > **Khi** bắt đầu ngồi vào máy buổi tối để làm hoặc hoàn thiện bài tập lab trước hạn nộp *(Situation)*, **học viên lớp AI đang dùng Discord** *(User)* **gặp khó khi** tìm đúng link tài liệu bản mới nhất, kiểm tra các bản sửa đề trong thread và xác nhận hạn nộp *(Job)* **bởi vì** thông tin nằm rải rác nhiều kênh/bình luận, bị trôi trong dòng chat, còn học viên lại không kịp lưu lúc đang bận và chủ động tắt thông báo kênh chung để tránh spam *(Barrier)*, **dẫn đến** tốn nhiều thời gian lục tìm, làm nhầm theo đề/dataset cũ, phải sửa gấp hoặc suýt trễ deadline 23:59 *(Consequence)*.
- **Bằng chứng ủng hộ từ Ngày 17:** `P01` (làm 2 tiếng theo đề cũ vì sót bình luận sửa đề, lục tìm `dataset` sửa lỗi tối T5 21:00) và `P03` (lướt tin lúc bận, tắt thông báo kênh chung nên sót bản bổ sung trong thread).
- **Ẩn số then chốt chưa được chứng minh:** Chưa rõ học viên chấp nhận sự đánh đổi nào giữa 3 cơ chế tự trị (tốn công tự gọi lệnh vs. phải duyệt DM 21:00 vs. rủi ro AI tự cập nhật nhầm) và cơ chế minh chứng nào đủ để họ tin tưởng.

---

## CHẶNG 2 · BA SOLUTION OPTIONS & COMPARISON CONTRACT *(GATE 2)*

### 1. Kế thừa từ Solution Parking Lot Ngày 17
- **Option A (Tự trị thấp — Pull):** Lệnh tra cứu `/tim-bai` trên Discord *(Ý tưởng #2)*.
- **Option B (Tự trị trung bình — Digest & Review):** Tóm tắt cuối ngày 21:00 qua DM kèm xem trước & chọn lưu *(Ý tưởng #1)*.
- **Option C (Tự trị cao — Auto-Sync & Undo):** Tự phát hiện bản sửa đề/dataset mới trong thread, tự cập nhật vào Bảng Bài Tập Cá Nhân + cảnh báo Diff & Hoàn tác *(Ý tưởng #3)*.

### 2. Thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants)
| Thành phần | Quy định thống nhất chung cho cả 3 Option (A / B / C) |
| :--- | :--- |
| **Target User** | Học viên lớp AI.20K dùng Discord lớp, ban ngày bận (tắt bớt thông báo kênh chung), làm bài buổi tối. |
| **Situation** | **21:00 tối thứ Năm**, mở laptop làm *Lab Tuần 4* (hạn nộp `23:59 thứ Sáu`) sau khi ban ngày chỉ lướt điện thoại. |
| **Task** | Tìm đúng **link dataset bản đã sửa lỗi**, kiểm tra **mục yêu cầu vừa sửa trong thread**, và xác nhận **hạn nộp chính xác**. |
| **Desired Outcome** | Có đủ tài liệu bản mới nhất + yêu cầu cập nhật + hạn nộp đúng trong **< 1 phút**, không phải lội kênh hay hỏi bạn. |
| **Data Fixture *(dùng chung 100%)*** | Bộ 6 tin nhắn mẫu trên 3 kênh (`#thong-bao`, `#hoi-dap-lab`, `#chat-buoi-hoc`): <br>1. `09:00 #thong-bao` — Labcoach đăng đề Lab Tuần 4 + `dataset_v1.csv` + hạn `23:59 thứ Sáu`. <br>2. `14:20 #thong-bao (thread #12)` — Labcoach sửa mục 3: *"Đổi cột phân tích sang dữ liệu sau lọc nhiễu"*. <br>3. `16:05 #hoi-dap-lab` — Học viên báo lỗi `dataset_v1.csv` thiếu cột. <br>4. `16:30 #hoi-dap-lab` — Labcoach gửi link Drive `dataset_v2_fixed.csv`. <br>5. `18:10 #chat-buoi-hoc` — 15 tin thảo luận nhiễu + 1 bạn hỏi *"hình như dời hạn sang thứ Bảy?"* *(chưa có TA xác nhận — test Uncertainty)*. <br>6. `19:00 #chat-buoi-hoc` — Link slide ôn tập buổi tối. |

### 3. Thành tố BẮT BUỘC PHẢI KHÁC BIỆT (30% Variables)
| Tiêu chí | Option A *(Tự trị thấp)* | Option B *(Tự trị trung bình)* | Option C *(Tự trị cao)* |
| :--- | :--- | :--- | :--- |
| **Solution Mechanism** | Tra cứu theo lệnh `/tim-bai` (AI im lặng hoàn toàn cho đến khi được gọi). | Bản tóm tắt cuối ngày 21:00 gửi DM dạng bản nháp để người dùng duyệt & chọn lưu. | Tự động đồng bộ vào Bảng Bài Tập Cá Nhân theo sự kiện + ghim cảnh báo Diff (Cũ → Mới). |
| **User Action** | Chủ động gõ `/tim-bai lab-tuan-4`, đọc kết quả và bấm mở link gốc. | Mở DM lúc 21:00, rà bản nháp, bấm **Lưu / Sửa / Bỏ qua**. | Mở bảng bài tập đã cập nhật sẵn; kiểm tra Diff, bấm **Hoàn tác** nếu AI cập nhật sai. |
| **AI Action** | Chỉ chạy khi được gọi: quét 3 kênh + thread, tách link v2 & bình luận sửa đề. | Tự chạy lúc 21:00: gom thay đổi trong ngày kèm nhãn độ tin cậy, chờ người duyệt. | Chạy nền theo sự kiện: phát hiện bản v2/sửa đề từ Labcoach → tự cập nhật bảng + đẩy 1 cảnh báo. |
| **Trigger** | Người dùng chủ động gọi lệnh. | Theo lịch cố định 21:00 mỗi tối. | Theo sự kiện khi Labcoach đăng bản sửa/link mới. |
| **Primary Trade-off** | 0% spam, toàn quyền kiểm soát **nhưng** dễ quên kiểm tra nếu không biết đề có sửa. | Gọn 1 lần/ngày, được duyệt trước **nhưng** phải chờ 21:00 và thêm bước đọc duyệt. | Luôn có bản mới nhất ngay lập tức **nhưng** có rủi ro AI tự ghi đè nhầm nếu thiếu Undo rõ. |

### 4. Distance Check *(không nhắc màu sắc / bố cục / câu chữ)*
- **Option A khác Option B ở chỗ:** Option A hoàn toàn thụ động và chỉ truy xuất khi học viên tự ra lệnh; Option B chủ động tổng hợp theo lịch cuối ngày và trình bản nháp để học viên duyệt lưu.
- **Option B khác Option C ở chỗ:** Option B chỉ gửi bản gợi ý và chờ con người quyết định lưu; Option C tự động cập nhật trực tiếp dữ liệu bài tập theo sự kiện và chuyển con người sang vai trò giám sát, hoàn tác.
- **Option A khác Option C ở chỗ:** Option A trao 100% quyền khởi phát cho con người (pull), còn Option C trao quyền phát hiện ngữ cảnh và tự động cập nhật nền cho AI (push & auto-sync kèm khôi phục).

---

## CHẶNG 3 · HUMAN–AI DESIGN PASS *(GATE 3)*

### 1. Human–AI Decision Table (4 trụ cột thiết kế)
| Trụ cột | Option A *(Lệnh `/tim-bai`)* | Option B *(DM Tóm tắt 21:00)* | Option C *(Tự động đồng bộ + Undo)* |
| :--- | :--- | :--- | :--- |
| **1. Expectation** | Ghi chú dưới khung lệnh: *"AI chỉ tìm trong 3 kênh & thread 7 ngày qua; không tự báo khi có sửa đề và không thay thế xác nhận TA."* Có gợi ý mẫu `/tim-bai lab-tuan-4`. | Đầu DM ghi rõ: *"Tóm tắt tự động 00:00–21:00 hôm nay (3 kênh đã chọn). Tin chưa có TA xác nhận gắn nhãn Chưa xác thực."* | Banner đầu bảng: *"AI chỉ tự cập nhật link/sửa đề từ tài khoản vai trò Labcoach/TA; tin học viên không tự sửa bảng."* |
| **2. Role & Agency** | **Act:** Quét & phân loại khi được gọi. **Ask:** Không. **Don't Act:** Không tự đổi deadline/lịch. **Cost of Failure:** Sót link v2 làm nhầm bản cũ → luôn hiện số thread đã quét + link gốc. | **Act:** Gom tin lúc 21:00 thành bản nháp. **Ask:** Hỏi xác nhận trước khi bấm *Lưu / Cập nhật deadline*. **Don't Act:** Không tự ghi đè bài cũ. **Cost of Failure:** Nhầm tin đồn dời hạn → lộ ngay ở bước Preview. | **Act:** Tự thay `dataset_v1 → v2_fixed` & thêm sửa đề mục 3 khi nguồn là Labcoach. **Ask:** Hỏi xác nhận với đổi deadline/tin độ tin cậy trung bình. **Don't Act:** Không tự nộp bài/xóa ghi chú riêng. **Cost of Failure:** Ghi đè nhầm → hiện rõ Diff + nút Undo 1 chạm. |
| **3. Evidence & Uncertainty** | Mỗi dòng gắn chip dẫn tới tin gốc (`#hoi-dap-lab · 16:30 · Labcoach`). Tin đồn thứ Bảy tách riêng khung viền vàng **"Chưa xác thực — Chưa có TA xác nhận"**. | Mọi mục kèm trích dẫn câu gốc + link nhảy vào thread + nhãn người gửi. Mục deadline mập mờ gắn cảnh báo vàng *"Chưa xác thực — xem ngữ cảnh gốc"*. | Thẻ thay đổi hiển thị **Cũ (`v1`) → Mới (`v2_fixed`)** + tên Labcoach + link gốc. Tin độ tin cậy thấp không tự đồng bộ mà đưa vào hộp **"Cần bạn tự kiểm tra"**. |
| **4. Control & Recovery** | Nút **Stop** dừng quét, lọc lại kênh, mở kênh gốc. **Fallback:** Nút *"Mở tìm kiếm gốc của Discord với từ khóa sẵn"*. | **Preview** toàn bộ trước khi lưu, **Edit** trực tiếp, **Reject/Bỏ qua** từng mục, đổi giờ hoặc **Tắt tóm tắt**. **Fallback:** Nút *"Mở danh sách tin gốc trong ngày"*. | Nút **Hoàn tác (Undo)** 1 chạm trên thẻ, **Edit** sửa tay, công tắc **Tạm dừng tự đồng bộ**. **Fallback:** Mọi bản cũ giữ nguyên trong **Lịch sử phiên bản (Version History)**. |

### 2. Feedback & Data Check
- **Tác động phản hồi:** Bấm *"Đánh dấu sai"* (A/B) hoặc *"Hoàn tác"* (C) cập nhật ngay trong phiên hiện tại và hỏi tùy chọn có lưu thành quy tắc cho phiên sau không.
- **Quyền riêng tư:** Chỉ đọc kênh lớp học do học viên tự chọn (không đọc DM cá nhân); có nút chọn lại kênh được phép đọc và xóa lịch sử tùy chỉnh AI.
