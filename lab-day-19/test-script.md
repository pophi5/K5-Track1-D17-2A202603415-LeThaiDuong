# Chặng 5 · Kịch Bản Thử Nghiệm Chuẩn (Test Script) — Nhóm `LeThaiDuong`

> Dùng chung cho cả 3 phiên kiểm thử độc lập ở Chặng 6 (mỗi phiên **20 phút**).

---

## 1. Timeline chuẩn 20 phút / phiên

| Mốc phút | Hoạt động | Nội dung chính |
| :---: | :--- | :--- |
| **0 – 2 phút** | Mở đầu & Xác thực bối cảnh | Đọc Opening Script + hỏi 1 câu *Relevant Context Question*. |
| **2 – 14 phút** | Trải nghiệm trọn bộ A / B / C *(4 phút / Option)* | Giao 1 *Outcome Task* duy nhất, im lặng quan sát 7 hành vi mục tiêu. |
| **14 – 18 phút** | Phỏng vấn so sánh & đánh đổi | Đặt 3 *Comparison Questions* làm rõ lựa chọn và sự đánh đổi. |
| **18 – 20 phút** | Chốt Feedback Note cá nhân | Điền bảng quan sát & bóc tách 4 tầng tư duy ngay khi còn nóng. |

### Thứ tự luân phiên A / B / C
- **Phiên 1** (Lê Thái Dương ↔ `P01` Cường): `A → B → C`
- **Phiên 2** (Đàm Hồng Thái ↔ `P02` Nguyễn Hà Anh): `B → C → A`
- **Phiên 3** (Phạm Quang Trường ↔ `P03` Lê Xuân Hạ): `C → A → B`

---

## 2. Kịch bản đọc nguyên văn (Opening, Context Question & Outcome Task)

### Opening Script *(đọc đầu buổi)*
> *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé."*

### Relevant Context Question *(1 câu duy nhất — tối đa 2 phút đầu)*
> *"Gần đây bạn có từng gặp khó khăn khi phải tìm lại link tài liệu mới nhất, kiểm tra bản sửa đề trong thread hoặc chốt lại hạn nộp bài trên Discord lớp vào buổi tối không?"*

### Outcome Task *(giữ nguyên cho cả A, B, C — KHÔNG chỉ tay vào nút bấm)*
> *"Trong tình huống tối thứ Năm lúc 21:00, bạn vừa ngồi vào máy để làm bài Lab Tuần 4 sau một ngày bận rộn chỉ kịp lướt điện thoại. Bạn hãy thử sử dụng từng phương án thiết kế để **tìm đúng link dataset bản mới nhất, kiểm tra xem đề bài có sửa đổi gì mới trong thread không, và xác nhận hạn nộp chính xác** để sẵn sàng làm bài."*

---

## 3. Bảy Hành Vi Quan Sát Mục Tiêu (Observation Focus)
1. **First Action:** Mắt nhìn vào đâu & bấm vào thành phần nào đầu tiên?
2. **Hesitation:** Khoảnh khắc dừng chuột, chần chừ hoặc cau mày > 3 giây.
3. **Evidence Read / Ignored:** Có bấm mở chip nguồn gốc & đọc cảnh báo vàng *"Chưa xác thực"* không, hay lướt qua?
4. **Misunderstanding:** Có hiểu sai mô hình tâm lý (tưởng AI tự lưu/tự đổi nhưng thực tế không, hoặc ngược lại)?
5. **Help Needed:** Số lần quay sang hỏi *"Cái này bấm vào đâu?"* hoặc *"Xong chưa?"*.
6. **Correction / Recovery:** Có tìm thấy và dùng được nút Edit / Stop / Undo / Fallback không?
7. **Selected Option & Trade-offs:** Chọn phương án nào và sẵn sàng hy sinh điều gì?

---

## 4. Sáu Luật Thép Điều Phối & 3 Câu Cứu Hộ
- **6 Luật Thép:** (1) Chỉ tester chạm chuột/bàn phím · (2) Cùng 1 Outcome Task cho A/B/C · (3) Cấm giải thích icon/nút · (4) Không lấp khoảng trống im lặng · (5) Cấm hỏi *"Bạn có thích không?"* · (6) Hỏi dội ngược nếu bị hỏi (*"Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?"*).
- **3 Câu Cứu Hộ (Rescue Questions khi tester bế tắc):**
  1. *"Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé."*
  2. *"Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"*
  3. *"Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?"*

---

## 5. Bộ 3 Câu Hỏi So Sánh (Phút 14 – 18)
1. *"Đặt mình vào tình huống học thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?"*
2. *"Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?"*
3. *"Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?"*
