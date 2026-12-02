# Lab Ngày 17 · Product Discovery (Làn Mở — Discord Lớp Học)

- **Danh sách thành viên:** Xem tại [TEAM.md](./TEAM.md)
- **Hồ sơ phỏng vấn (Chặng 3):** Xem thư mục `interview/` ([2A202603415-notes.md](./interview/2A202603415-notes.md), [2A202603927-notes.md](./interview/2A202603927-notes.md), [2A202603378-notes.md](./interview/2A202603378-notes.md))
- **Tài liệu chi tiết từng chặng:** [01-problem-hypothesis.md](./01-problem-hypothesis.md) · [02-conversation-guide.md](./02-conversation-guide.md) · [03-interview-records.md](./03-interview-records.md) · [04-practice-reflection.md](./04-practice-reflection.md)

---

## 1. Case Đã Chọn (Làn Mở — Discord Lớp Học)

### Discord lớp học: Tóm tắt lịch học, hạn nộp bài và đường dẫn tài liệu cuối ngày

Trên server Discord của lớp học có chế độ “Tóm tắt cuối ngày”. Vào 21:00 mỗi tối, AI đọc toàn bộ tin nhắn phát sinh trong ngày ở các kênh của lớp để:
1. Tách riêng các thông báo về **lịch học** (giờ học, đổi lịch, link phòng học).
2. Tách riêng các thông báo về **hạn deadline bài tập** (tên bài, thời hạn, cách nộp).
3. Gom các **đường dẫn tài liệu** (slide, video, đề bài, link tham khảo) được gửi trong ngày.
4. Gửi một bản tóm tắt chia theo 3 mục đó vào tin nhắn riêng (DM) của học viên trên Discord, mỗi mục gắn kèm đường dẫn nhảy thẳng tới tin nhắn gốc.

| Thành phần | Solution đã mô tả |
| :--- | :--- |
| **Trigger** | 21:00 mỗi tối, tự chạy |
| **Input** | Toàn bộ tin nhắn, thread, file và link gửi trong ngày ở các kênh lớp học trên Discord |
| **AI action** | Lọc và phân loại tin nhắn vào 3 nhóm (lịch học, hạn deadline bài tập, đường dẫn tài liệu) kèm link tin nhắn gốc |
| **Output** | Một bản tóm tắt chia theo 3 mục gửi vào DM của học viên |
| **User control** | Học viên chọn các kênh muốn theo dõi, đổi giờ nhận hoặc tắt chế độ tóm tắt |

**Người phù hợp để phỏng vấn:** Học viên ngoài nhóm, trong **7 ngày gần đây** đã phải tìm lại hoặc suýt bỏ sót lịch học, hạn nộp bài tập hoặc đường dẫn tài liệu trên server Discord của lớp.

---

## 2. Problem Hypothesis Brief (Kết Quả Chặng 1)

*(Chi tiết đầy đủ xem tại [01-problem-hypothesis.md](./01-problem-hypothesis.md))*

- **Capability trung tính:** Giúp học viên nắm bắt đầy đủ và truy cập lại được 3 nhóm thông tin học tập quan trọng trong ngày (lịch học, hạn nộp bài tập, đường dẫn tài liệu) mà không phải tự rà soát thủ công toàn bộ luồng tin nhắn của lớp.
- **Chuỗi Change kỳ vọng:** Solution → Học viên thấy tập trung 3 nhóm thông tin ở một chỗ → Học viên chủ động kiểm tra/mở lại trước khi học hoặc làm bài → Outcome (không bỏ sót lịch/deadline và giảm thời gian tìm tài liệu).
- **Actor ưu tiên điều tra:** **Học viên** (bên trực tiếp chịu hậu quả nếu bỏ sót và sẵn có ngay trong lớp để phỏng vấn & test prototype Ngày 19; các actor liên quan khác: Giảng viên/TA, thành viên cùng nhóm).
- **JTBD Hypothesis:** *"Khi kết thúc một ngày học hoặc bắt đầu ngồi vào làm bài tập của chương trình, tôi muốn nhanh chóng nắm đủ lịch học sắp tới, hạn nộp bài và mở đúng tài liệu liên quan, để có thể học và nộp bài đúng hạn mà không tốn thời gian lục lại tin nhắn hay lo bị sót thông báo."*
- **Hai giả thuyết Pain cạnh tranh:**
  - **Pain A (Chọn điều tra trước — Nhiễu & trôi tin):** Tin nhắn quan trọng nằm rải ở nhiều kênh Discord và bị trôi dưới lượng lớn tin nhắn thảo luận/hỏi đáp trong ngày → tốn thời gian lội tìm, bỏ sót thông báo hoặc nộp bài sát giờ.
  - **Pain B (Cạnh tranh — Không lưu kịp lúc đọc):** Học viên đã thấy lúc mới gửi nhưng không kịp lưu lại có hệ thống → đến lúc cần làm bài phải quay lại tìm từ đầu hoặc hỏi bạn/TA.
- **Điều kiện làm giả thuyết sai/phải sửa:** Học viên theo dõi lịch/deadline/tài liệu chủ yếu qua LMS/email chứ không phụ thuộc Discord; hoặc tìm ra trên Discord trong vài giây không thấy phiền; hoặc chỉ 1 trong 3 luồng thực sự gây pain.
- **Solution Parking Lot (5 hướng, có hướng không dùng AI):** (1) Tóm tắt cuối ngày 21:00 qua DM *(AI)*; (2) Bot hỏi đáp `/tim-bai` trả tin nhắn gốc *(AI)*; (3) Bot phát hiện deadline/link và đẩy 1 chạm sang Google Calendar/Notion *(AI)*; (4) Tách 3 kênh chỉ-đọc `#lich-hoc`, `#deadline`, `#tai-lieu` trên Discord *(Không AI)*; (5) Bảng Notion/Google Sheet tổng hợp cố định ghim đầu server *(Không AI)*.

---

## 3. Conversation Guide Phiên Bản Cuối

*(Đã tổng hợp sau 3 lượt phỏng vấn `P01`, `P02`, `P03`; chi tiết tại [02-conversation-guide.md](./02-conversation-guide.md) và bảng log chỉnh sửa tại [04-practice-reflection.md](./04-practice-reflection.md))*

- **Tiêu chí tuyển người:** Đã phải tìm lại hoặc kiểm tra lịch học, hạn nộp bài tập hoặc đường dẫn tài liệu trên server Discord của lớp trong vòng **7 ngày gần đây**.
- **Recruitment check:** *"Trong 7 ngày vừa qua, bạn có lần nào phải mở lại Discord lớp để xem lịch học, kiểm tra hạn nộp bài hoặc tìm lại một đường dẫn tài liệu không?"*
- **Story opener:** *"Kể mình nghe về **lần gần nhất** bạn phải mở lại Discord lớp để tìm một đường dẫn tài liệu, xem lại hạn nộp bài tập hoặc kiểm tra lịch học?"*
- **Big 3 Questions:**
  1. *"Trong tình huống gần nhất bạn vừa kể, bạn đã tìm thông tin đó bằng cách nào — từng bước bạn bấm vào đâu, và mất khoảng bao lâu mới thấy?"*
  2. *"Thường khi thấy giảng viên hoặc TA vừa gửi lịch học, hạn nộp hay link tài liệu trên Discord, bạn làm gì ngay lúc đó để sau này không quên hoặc không phải tìm lại?"*
  3. **3a:** *"Trong 1–2 tuần qua, có lần nào bạn suýt trễ deadline, nhầm lịch học hoặc mất công vì không tìm thấy kịp thông tin không?"* <br>**3b:** *"Giữa lịch học, hạn nộp bài và link tài liệu, cái nào làm bạn tốn công nhất và vì sao?"*
- **Các điểm đã sửa sau khi phỏng vấn:**
  - Tách **Câu 3** thành 2 câu ngắn **3a** (hậu quả thực tế) và **3b** (so sánh 3 luồng) để tránh hỏi dồn 2 ý cùng lúc (`P01`).
  - Nhấn mạnh thứ tự hỏi đủ *Recruitment check → Story opener → Câu 1 → Câu 2 → Câu 3a/3b* kèm probe đào sâu hành động thực tế, workaround và hậu quả (`P01`, `P02`).
  - Bổ sung probe đào sâu vào **link tài liệu và các bản sửa đề/dataset nằm trong thread hoặc bình luận** — nhất là khi học viên tắt thông báo kênh chung vì sợ spam (`P01`, `P03`), đồng thời không mặc định mọi khó khăn đều do trôi tin trên Discord (`P02`).

---

## 4. Practice Reflection

*(Mỗi thành viên tự nghe lại bản ghi và điền 3 câu trả lời ở Chặng 4 — xem chi tiết tại [04-practice-reflection.md](./04-practice-reflection.md))*

### Lê Thái Dương — `2A202603415`
1. **Câu hỏi nào đã giúp user kể một tình huống cụ thể?** Story opener (*"lần gần nhất..."*) và Câu 3a (*"suýt trễ deadline..."*) giúp Cường kể 2 tình huống cụ thể có mốc giờ rõ (tối T5 lúc 21:00 lục link dataset bị lỗi; tuần trước làm 2 tiếng theo đề cũ do sót bình luận sửa đề, phải sửa gấp gần 1 tiếng suýt trễ 23:59). Câu 3b so sánh 3 luồng làm lộ rõ **link tài liệu** là điểm đau lớn nhất.
2. **Chỗ nào mình cần làm tốt hơn ở lần phỏng vấn thật?** Cần hỏi đủ theo trình tự (*Recruitment check → Câu 1 → Câu 2*) thay vì nhảy thẳng từ Story opener sang Câu 3; bổ sung câu probe đào sâu thao tác và thời gian tìm; để người được phỏng vấn kể tự nhiên hoàn toàn không theo ý chuẩn bị sẵn.
3. **Sau khi phỏng vấn, nhóm đã sửa Conversation Guide ở đâu và vì sao?** Tách Câu 3 thành 3a & 3b cho đỡ dài và dễ trả lời; ghi rõ thứ tự bước để không sót câu kiểm chứng H1 vs. H2; thêm probe đào sâu vào link tài liệu và bản sửa đề trong bình luận/thread.

### Đàm Hồng Thái — `2A202603927`
1. **Câu hỏi nào đã giúp user kể một tình huống cụ thể?** Theo ghi chép, câu hỏi gợi người tham gia kể về lần gần nhất họ thấy không chắc bài đã đáp ứng yêu cầu đầu ra đã làm rõ bối cảnh: buổi lab đầu tiên khoảng 16h, hạn nộp trước 0h hôm sau. Cần đối chiếu bản ghi để xác nhận câu hỏi nguyên văn.
2. **Chỗ nào mình cần làm tốt hơn ở lần phỏng vấn thật?** Hỏi tiếp về hành động thực tế: người tham gia đã chọn cách đóng gói nào, tìm hướng dẫn ở đâu, có hỏi bạn/TA hay kiểm tra lại theo cách nào, và việc đó tốn bao lâu hoặc ảnh hưởng đến việc nộp bài ra sao. Ghi chép hiện tại cho biết sự phân vân nhưng chưa làm rõ workaround và hậu quả cụ thể.
3. **Sau khi phỏng vấn, nhóm đã sửa Conversation Guide ở đâu và vì sao?** Đề xuất rà soát Story opener và câu hỏi đào sâu: hỏi về một lần gần nhất người học đối chiếu bài với yêu cầu đầu ra, cách nộp và mức độ chi tiết được yêu cầu; hỏi tiếp họ đã làm gì khi thiếu ví dụ mẫu hoặc tiêu chí chấm, tránh mặc định nguyên nhân ban đầu chỉ nằm ở việc tìm thông tin trên Discord.

### Phạm Quang Trường — `2A202603378`
1. **Câu hỏi nào đã giúp user kể một tình huống cụ thể?** Câu 2 (*"khi thấy giảng viên/TA vừa gửi tin trên Discord, bạn làm gì ngay lúc đó..."*) khơi đúng chuỗi hành vi thực tế và các workaround hay gãy: lướt tin lúc ở ngoài đường/bận (*"tối về mở máy tính xem sau"*), dán vào Zalo *"Cloud của tôi"*, chụp màn hình hoặc thả emoji nhưng vẫn bị trôi/lẫn lộn, và tắt thông báo kênh chung chống spam nên sót bản bổ sung trong thread.
2. **Chỗ nào mình cần làm tốt hơn ở lần phỏng vấn thật?** Cần dùng phản xạ **Anchor** để neo từ câu kể thói quen chung (*"Đa số lúc..."*, *"Nhiều khi..."*) về một lần cụ thể gần nhất, hỏi rõ mất bao nhiêu phút lục lại và hậu quả thực tế (có trễ hạn/làm nhầm bản cũ không).
3. **Sau khi phỏng vấn, nhóm đã sửa Conversation Guide ở đâu và vì sao?** Bổ sung probe đào sâu vào bối cảnh nhận tin lúc đang bận, hành vi tắt thông báo kênh chung vì sợ spam và cách phát hiện bản sửa trong thread — vì `P03` cho thấy pain đến từ cả việc không lưu kịp lúc đọc (Pain B) lẫn việc tự tắt thông báo.

---

## 5. AI Support Log

- **Ai dùng & dùng công cụ gì:** Lê Thái Dương (`2A202603415`) dùng trợ lý AI (Antigravity / Gemini).
- **AI đã giúp gì:**
  - Chuẩn hóa mô tả Case Làn mở trên Discord theo đúng mẫu đề bài (chỉ nêu solution, bảng 5 thành phần, không lộ problem/JTBD/outcome).
  - Gợi ý khung diễn đạt cho Chặng 1 (Problem Hypothesis, 2 giả thuyết cạnh tranh, Evidence Map, Solution Parking Lot) và dựng khung Conversation Guide Chặng 2 theo đúng form *The Mom Test*.
  - Tạo cấu trúc repo và mẫu file trống cho `TEAM.md`, `interview/*-notes.md` và Chặng 4.
  - Hỗ trợ nghe lại bản ghi âm phỏng vấn `P01` (Cường) để bóc tách Facts vào bảng Interview Record, kiểm tra các nhánh của 3 thành viên và tổng hợp đồng bộ vào các file chung của nhóm (`TEAM.md`, `02`, `03`, `04`, `README.md`).
- **Điểm AI còn thiếu / hời hợt & nhóm đã tự sửa thế nào:**
  - Ban đầu AI gợi ý chung nhiều nền tảng chat (Zalo/Slack/Discord) và đề xuất 2 luồng; nhóm đã tự chốt đúng bối cảnh thực tế của lớp là **Discord** và cụ thể hóa thành **3 luồng** (*lịch học, hạn deadline bài tập, đường dẫn tài liệu*).
  - Sau khi tổng hợp cả 3 phỏng vấn (`P01`, `P02`, `P03`), nhóm thấy rõ hơn thực tế ngoài giả thuyết ban đầu: **lịch học** hầu như không gây pain, điểm đau chính nằm ở **link tài liệu & bản sửa đề trong thread/bình luận** (`P01`, `P03`), thói quen **lướt tin lúc bận + tắt thông báo chống spam** (`P03`) và sự không chắc chắn về tiêu chí/định dạng nộp bài (`P02`).
- **Cam kết:** Không dùng AI tạo interview data, bịa quote hay viết Practice Reflection thay cho việc tự nghe lại bản ghi.
