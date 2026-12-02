# Lab Ngày 19 · Three Prototypes, One Next Change (`LeThaiDuong`)

> **Repo nộp bài:** `K5-Track1-Day19-LeThaiDuong` · **Danh sách thành viên:** xem tại [TEAM.md](./TEAM.md)
> **Tài liệu thiết kế 3 Option (Chặng 1–3):** [three-option-design-sheet.md](./three-option-design-sheet.md) · **Link Prototype A/B/C:** [prototype-link.md](./prototype-link.md)
> **Phiếu phản hồi 3 phiên test:** [2A202603415](./prototype-feedback-2A202603415.md) · [2A202603927](./prototype-feedback-2A202603927.md) · [2A202603378](./prototype-feedback-2A202603378.md) · **Tổng hợp nhóm:** [group-feedback-synthesis.md](./group-feedback-synthesis.md)

---

## 1. Case của nhóm
- **Case nghiên cứu (kế thừa từ Ngày 17):** Làn mở — *Discord lớp học: Theo dõi đường dẫn tài liệu, bản sửa đề trong thread/bình luận và hạn nộp bài tập*.
- **Danh sách thành viên:** Xem chi tiết tại [TEAM.md](./TEAM.md) (Lê Thái Dương `2A202603415`, Đàm Hồng Thái `2A202603927`, Phạm Quang Trường `2A202603378`).

---

## 2. Hypothesis Problem
> **Khi** bắt đầu ngồi vào máy buổi tối để làm hoặc hoàn thiện bài tập lab trước hạn nộp *(Situation)*, **học viên lớp AI đang dùng Discord** *(User)* **gặp khó khi** tìm đúng link tài liệu bản mới nhất, kiểm tra các bản sửa đề trong thread và xác nhận hạn nộp *(Job)* **bởi vì** thông tin nằm rải rác nhiều kênh/bình luận, bị trôi trong dòng chat, còn học viên lại không kịp lưu lúc đang bận và chủ động tắt thông báo kênh chung để tránh spam *(Barrier)*, **dẫn đến** tốn nhiều thời gian lục tìm, làm nhầm theo đề/dataset cũ, phải sửa gấp hoặc suýt trễ deadline 23:59 *(Consequence)*.

- **Bằng chứng từ Ngày 17:** `P01` làm 2 tiếng theo file đề cũ vì sót bình luận sửa đề dưới thông báo → sửa gấp gần 1 tiếng suýt trễ 23:59; `P03` lướt tin lúc đang bận (*"tối về mở máy tính xem sau"*) và tắt thông báo kênh chung vì sợ spam nên bỏ sót bản bổ sung của TA trong thread.
- **Ẩn số then chốt cần kiểm chứng hôm nay:** Mức độ tự trị nào của AI khiến học viên tin tưởng và thao tác hiệu quả nhất khi xử lý tài liệu/bản sửa đề trong thread mà không gây cảm giác bị spam hay mất quyền kiểm soát.

---

## 3. Three Solution Options
*(Chi tiết Comparison Contract 70/30, Distance Check và bảng Human–AI 4 trụ cột xem tại [three-option-design-sheet.md](./three-option-design-sheet.md); link trải nghiệm xem tại [prototype-link.md](./prototype-link.md))*

| Option | Cơ chế vận hành | Mức tự trị AI | Phân quyền Người – AI | Link Prototype |
| :---: | :--- | :---: | :--- | :--- |
| **Option A** | **Tra cứu theo lệnh `/tim-bai`** *(Pull / User-Led)* | **Thấp** (Im lặng chờ) | Học viên chủ động gõ lệnh khi ngồi làm bài → AI lọc 3 kênh & thread trả link tài liệu + bản sửa đề kèm link tin gốc. | [Mở Option A](https://pophi5.github.io/K5-Track1-Day19-LeThaiDuong/prototypes/option-a/) |
| **Option B** | **Bản tóm tắt 21:00 qua DM + Duyệt lưu** *(Digest & Review)* | **Trung bình** (Hỏi trước) | 21:00 AI tự gom tài liệu/bản sửa/deadline trong ngày gửi DM bản nháp → Học viên xem trước, sửa/chọn lưu hoặc bỏ qua. | [Mở Option B](https://pophi5.github.io/K5-Track1-Day19-LeThaiDuong/prototypes/option-b/) |
| **Option C** | **Tự động đồng bộ Bảng Bài Tập + Cảnh báo Diff & Undo** *(Auto-Sync)* | **Cao** (Tự làm + hoàn tác) | Khi Labcoach gửi bản sửa đề/dataset v2 trong thread, AI tự cập nhật vào bảng bài tập + ghim cảnh báo (Cũ → Mới); học viên giám sát & có nút Hoàn tác. | [Mở Option C](https://pophi5.github.io/K5-Track1-Day19-LeThaiDuong/prototypes/option-c/) |

---

## 4. Đóng góp của từng thành viên

### Lê Thái Dương — `2A202603415`
- **Option phụ trách:** Option A *(Lệnh tra cứu `/tim-bai` — Tự trị thấp)*.
- **Đóng góp vào Human–AI Decision Table & bài nhóm:** Tổng hợp Insight Summary Ngày 17, khoá Hypothesis Problem 5 thành tố, thiết kế bộ Data Fixture 6 tin nhắn dùng chung (70% Invariants) và điền trụ cột Expectation / Evidence / Recovery cho Option A.
- **Hỗ trợ đồng đội & kiểm thử:** Dựng khung repo nộp bài chuẩn, bấm test chéo Option B & C và điều phối phiên kiểm thử `A → B → C` với `P01` Cường (`shin0030003`).

### Đàm Hồng Thái — `2A202603927`
- **Option phụ trách:** Option B *(Bản tóm tắt 21:00 qua DM + Preview/Edit/Lưu — Tự trị trung bình)*.
- **Đóng góp vào Human–AI Decision Table & bài nhóm:** Tham gia rà soát Distance Check, hoàn thiện 4 trụ cột Human–AI cho Option B *(tập trung cơ chế Ask trước khi lưu và cảnh báo tin chưa xác thực)*.
- **Hỗ trợ đồng đội & kiểm thử:** Bấm test chéo Option A & C và điều phối phiên kiểm thử `B → C → A` với `P02` Nguyễn Hà Anh (`haanhasd`).

### Phạm Quang Trường — `2A202603378`
- **Option phụ trách:** Option C *(Tự động đồng bộ Bảng Bài Tập + Cảnh báo Diff & Undo — Tự trị cao)*.
- **Đóng góp vào Human–AI Decision Table & bài nhóm:** Tham gia chốt 3 cơ chế đối lập, hoàn thiện 4 trụ cột Human–AI cho Option C *(tập trung phân tách Act vs. Ask theo độ tin cậy và cơ chế Undo / Version History)*.
- **Hỗ trợ đồng đội & kiểm thử:** Bấm test chéo Option A & B và điều phối phiên kiểm thử `C → A → B` với `P03` Lê Xuân Hạ (`imharu666`).

---

## 5. Dữ liệu kiểm thử & Bài học
*(Chi tiết từng phiên xem tại `prototype-feedback-*.md` và tổng hợp nhóm tại [group-feedback-synthesis.md](./group-feedback-synthesis.md) — chỉ điền bằng dữ kiện quan sát thật sau Chặng 6)*

### Tóm tắt 3 phiên kiểm thử (A / B / C)
| Phiên | Facilitator | Tester (Ngày 17) | Thứ tự test | Hành vi quan sát nổi bật & Sự đánh đổi tester nêu ra |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Lê Thái Dương (`2A202603415`) | `P01` Cường | `A → B → C` | `*(Điền sau khi test thật)*` |
| 2 | Đàm Hồng Thái (`2A202603927`) | `P02` Nguyễn Hà Anh | `B → C → A` | `*(Điền sau khi test thật)*` |
| 3 | Phạm Quang Trường (`2A202603378`) | `P03` Lê Xuân Hạ | `C → A → B` | `*(Điền sau khi test thật)*` |

### Quy luật chung, Next Change & Still Unproven
- **Quy luật hành vi lặp lại (Patterns):** `*(Điền sau 20 phút tổng hợp Chặng 6)*`
- **Quyết định Next Change của nhóm:** `*(Viết theo chuẩn khoa học: "Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập. Người dùng thực tế đã thao tác [...] và gặp trở ngại ở [...], do đó ở vòng phát triển tiếp theo nhóm quyết định sẽ [...]")*`
- **Những ẩn số Still Unproven:** `*(Điền các điều 3 phiên test ngắn chưa thể chứng minh)*`

---

## 6. AI Support Log
*(Xem chi tiết đầy đủ tại [ai-support-log.md](./ai-support-log.md))*
- **Người dùng & công cụ:** Lê Thái Dương (`2A202603415`) dùng Antigravity / Gemini *(bổ sung thêm nếu Thái hoặc Trường có dùng)*.
- **AI đã hỗ trợ hiệu quả:** Đóng gói Insight Summary từ 3 bản notes Ngày 17, dựng khung Comparison Contract (70/30), Human–AI Decision Table 4 trụ cột, sinh bộ 6 tin nhắn mẫu (Data Fixture) và chuẩn hóa cấu trúc repo nộp bài Ngày 19.
- **Nhóm đã tự kiểm tra & chỉnh sửa:** Rà soát nguyên văn bằng chứng Ngày 17, kiểm tra chéo các tiêu chí GATE 1–4; **cam kết không dùng AI bịa quote, giả mạo hành vi tester hay viết hộ Feedback Notes thực địa**.
