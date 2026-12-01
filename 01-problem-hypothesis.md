# Chặng 1 · Đặt Giả Thuyết (Problem Hypothesis)

- **Case đã chọn:** Làn mở — *Discord lớp học: Tóm tắt lịch học, hạn nộp bài và đường dẫn tài liệu cuối ngày*
- **Trạng thái:** Toàn bộ nội dung dưới đây là **hypothesis** (chưa phải fact về user), được dùng làm đầu vào để kiểm chứng bằng phỏng vấn ở Chặng 3.

---

## 1. Solution — Gỡ solution khỏi hình thức cụ thể

- **Solution directive (nguyên văn):**
  > Trên server Discord của lớp học có chế độ “Tóm tắt cuối ngày”. Vào 21:00 mỗi tối, AI đọc toàn bộ tin nhắn phát sinh trong ngày ở các kênh của lớp để: (1) Tách riêng các thông báo về lịch học (giờ học, đổi lịch, link phòng học); (2) Tách riêng các thông báo về hạn deadline bài tập (tên bài, thời hạn, cách nộp); (3) Gom các đường dẫn tài liệu (slide, video, đề bài, link tham khảo) được gửi trong ngày; (4) Gửi một bản tóm tắt chia theo 3 mục đó vào DM của học viên kèm đường dẫn nhảy tới tin nhắn gốc.

- **Capability trung tính (bỏ tên feature, giao diện, công nghệ):**
  > Giúp học viên nắm bắt đầy đủ và truy cập lại được 3 nhóm thông tin học tập quan trọng trong ngày (lịch học, hạn nộp bài tập, đường dẫn tài liệu) mà không phải tự rà soát thủ công toàn bộ luồng tin nhắn của lớp.

---

## 2. Change — Làm lộ chuỗi thay đổi được kỳ vọng

**Chuỗi thay đổi:**
> **Solution** *(bản tổng hợp 3 mục kèm link gốc gửi cuối ngày)* → **Học viên nhìn thấy tập trung toàn bộ lịch học, hạn nộp và link tài liệu trong ngày ở một chỗ** → **Học viên chủ động kiểm tra, lưu hoặc mở lại đúng thông tin trước khi học/làm bài** → **Outcome** *(không bỏ sót lịch học/deadline và giảm thời gian tìm lại tài liệu)*.

**Các thay đổi được kỳ vọng:**
1. **Nhận thức thay đổi:** Học viên nhận ra ngay trong ngày có thay đổi lịch học, deadline mới hoặc tài liệu mới được gửi mà không cần tự nhớ để đi kiểm tra từng kênh.
2. **Hành vi thay đổi (điều kiện để outcome xảy ra):** Học viên hình thành thói quen mở xem bản tổng hợp cuối ngày (hoặc dùng nó làm điểm tra cứu khi bắt đầu làm bài) thay vì lướt ngược lịch sử chat hay nhắn hỏi lại bạn/TA.
3. **Kết quả kỳ vọng (Outcome):** Giảm tình trạng quên/nộp sát deadline, giảm nhầm giờ học và rút ngắn thời gian tìm lại đường dẫn tài liệu khi làm bài lab.

---

## 3. Actor — Xác định các nhóm người có liên quan

| Actor | Họ đang làm gì? | Pain hoặc hậu quả có thể có | Họ hưởng lợi thế nào? |
| :--- | :--- | :--- | :--- |
| **Học viên** | Tham gia các buổi học, làm bài lab hằng ngày và theo dõi thông báo trên nhiều kênh Discord của lớp. | Bị trôi/sót lịch học, quên hoặc nộp sát giờ bài tập; tốn thời gian lội ngược nhiều kênh để tìm lại link slide/đề bài. | Nắm chắc lịch học & hạn nộp, mở lại đúng tài liệu nhanh hơn, giảm căng thẳng khi chạy bài. |
| **Giảng viên / TA** | Gửi lịch học, đề bài, hạn nộp và tài liệu vào các kênh trên Discord lớp. | Thông báo đã gửi nhưng học viên vẫn bỏ sót, phải trả lời lặp đi lặp lại cùng một câu hỏi về hạn nộp hoặc xin lại link tài liệu. | Giảm câu hỏi lặp lại, học viên nộp bài đúng hạn và đúng yêu cầu hơn. |
| **Thành viên cùng nhóm học** | Phối hợp làm bài lab nhóm theo lịch chung và hạn nộp chung. | Một thành viên quên lịch hoặc nhầm deadline/đề bài khiến cả nhóm bị chậm tiến độ. | Cả nhóm đồng bộ cùng một thông tin lịch học, hạn nộp và tài liệu mới nhất. |

- **Actor nhóm chọn để điều tra trước:** **Học viên** đang theo học chương trình AI này.
- **Vì sao chọn nhánh này thay vì actor khác:** Học viên là người trực tiếp tiếp nhận 3 luồng thông tin hằng ngày, chịu hậu quả trực tiếp nhất nếu bỏ sót (trễ bài, mất điểm, tốn thời gian tìm tài liệu), đồng thời có sẵn ngay trong lớp để phỏng vấn ở Chặng 3 và thử prototype ở Ngày 19.

---

## 4. Situation & Job — User đang cố làm gì trong tình huống nào?

- **Tình huống bắt đầu:** Cuối ngày học hoặc khi bắt đầu ngồi vào làm bài lab / chuẩn bị cho buổi học tiếp theo, sau khi server Discord của lớp đã có nhiều tin nhắn mới phát sinh trong ngày.
- **→ User muốn hoàn thành việc gì:** Xác nhận lại chính xác lịch học sắp tới, hạn nộp bài tập và mở đúng đường dẫn tài liệu (slide, đề bài, link nộp) cần dùng.
- **→ Hiện tại họ làm như thế nào:** Mở từng kênh trên Discord lớp, lướt ngược lịch sử tin nhắn, gõ từ khóa vào ô tìm kiếm của Discord, mở mục tin ghim (Pinned Messages), hoặc nhắn hỏi lại bạn cùng lớp/TA.
- **→ Điểm bắt đầu gặp vướng mắc:** Khi không nhớ thông tin nằm ở kênh nào, tin nhắn quan trọng bị chôn dưới nhiều tin nhắn thảo luận, hoặc khi tìm ra nhiều phiên bản link/hạn nộp khác nhau.

**Mô tả Situation & Job:**
> Khi chuẩn bị làm bài tập hoặc sắp xếp kế hoạch cho buổi học tiếp theo sau một ngày có nhiều thông báo mới trên Discord lớp, **học viên** đang cố **kiểm tra lại lịch học, hạn nộp bài và mở đúng đường dẫn tài liệu** bằng cách **tự lướt ngược các kênh Discord, dùng ô tìm kiếm hoặc hỏi lại bạn cùng lớp**.

**JTBD Hypothesis:**
> **Khi** kết thúc một ngày học hoặc bắt đầu ngồi vào làm bài tập của chương trình, **tôi muốn** nhanh chóng nắm đủ lịch học sắp tới, hạn nộp bài và mở đúng tài liệu liên quan, **để có thể** học và nộp bài đúng hạn mà không tốn thời gian lục lại tin nhắn hay lo bị sót thông báo.

---

## 5. Pain — Các cách giải thích cạnh tranh

- **Pain Hypothesis A (Nhiễu & trôi tin nhắn):**
  > Khi chuẩn bị làm bài tập hoặc sắp xếp lịch cho buổi học tiếp theo, **học viên** gặp khó khăn trong việc **nắm bắt đầy đủ lịch học, hạn nộp và link tài liệu trên Discord** vì **tin nhắn quan trọng nằm rải ở nhiều kênh và nhanh chóng bị trôi dưới lượng lớn tin nhắn thảo luận/hỏi đáp trong ngày**, dẫn đến **tốn nhiều thời gian lội tìm lại, bỏ sót thông báo hoặc nộp bài sát giờ**.

- **Pain Hypothesis B — cách giải thích cạnh tranh (Không lưu kịp lúc đọc):**
  > Khi chuẩn bị làm bài tập hoặc sắp xếp lịch cho buổi học tiếp theo, **học viên** gặp khó khăn trong việc **mở lại đúng đường dẫn tài liệu và nhớ chính xác hạn nộp** vì **dù đã đọc thấy thông báo lúc mới gửi nhưng không kịp lưu lại có hệ thống (do đang bận hoặc ngại chép sang công cụ khác)**, dẫn đến **lúc cần làm bài phải đi tìm lại từ đầu hoặc phải hỏi lại bạn/TA**.

- **Giả thuyết nhóm chọn để điều tra trước:** **A** *(song song kiểm tra xem B hoặc yếu tố phân tán nhiều nền tảng ngoài Discord có xuất hiện mạnh hơn trong thực tế không)*.
- **Lý do chọn:** Giả thuyết A gắn trực tiếp nhất với bối cảnh vận hành của lớp trên Discord và là giả định ngầm lớn nhất đằng sau solution directive — kiểm tra A trước giúp nhóm sớm biết pain thật nằm ở *"nhiễu/trôi tin"* hay nằm ở *"thói quen lưu trữ/phân tán kênh"*.

---

## 6. Evidence — Điều cần tìm trước khi viết câu hỏi

| Cần kiểm tra | Evidence làm nhóm tin hơn | Evidence làm nhóm nghi ngờ hoặc bác bỏ |
| :--- | :--- | :--- |
| **Situation có thật** | User kể được cụ thể ít nhất 1 lần trong 7 ngày gần nhất phải quay lại Discord tìm lịch học, deadline hoặc link tài liệu. | User không dùng Discord để xem 3 thứ này (chỉ xem LMS/email/lịch riêng) hoặc chưa từng phải tìm lại trong tuần qua. |
| **Pain có ý nghĩa** | User mất nhiều phút lội qua nhiều kênh/thread, phải thử nhiều từ khóa tìm kiếm hoặc thấy bực/lo lắng sợ sót bài. | User tìm ra trong vài giây bằng thanh search hoặc kênh thông báo đã rất gọn, không thấy phiền. |
| **Workaround tồn tại** | User đã tự tạo cách chữa cháy: chuyển tiếp link sang chỗ khác, lưu vào Notion/Zalo Cloud, chụp màn hình, đặt báo thức riêng, hoặc nhắn hỏi bạn/TA. | User không làm bất kỳ cách lưu/theo dõi thêm nào mà vẫn theo kịp mọi lịch học và deadline bình thường. |
| **Consequence tồn tại** | User từng bỏ lỡ hoặc suýt trễ deadline, vào muộn/nhầm lịch học, làm nhầm phiên bản đề bài hoặc bị gián đoạn mạch học. | Dù hơi bất tiện nhưng chưa bao giờ gây trễ hạn, nhầm lịch hay tốn đáng kể thời gian; user sống chung thoải mái. |
| **Pattern có lặp** | Tình trạng phải lục tìm hoặc lo sót thông tin lặp lại nhiều lần mỗi tuần (gần như mỗi ngày có bài lab mới). | Chỉ xảy ra duy nhất 1 lần cá biệt (ví dụ ngày khai giảng hoặc lần đổi lịch đột xuất) rồi không lặp lại nữa. |

---

## 7. Chốt Problem Hypothesis và Solution Parking Lot

- **Problem Hypothesis nhóm mang sang Chặng 2:**
  > Khi chuẩn bị làm bài tập hoặc lên kế hoạch cho buổi học tiếp theo trong chương trình AI, học viên gặp khó khăn trong việc theo dõi đủ lịch học, hạn nộp bài và tìm lại đúng đường dẫn tài liệu trên Discord lớp vì thông tin quan trọng bị trôi lẫn trong nhiều kênh và tin nhắn thảo luận trong ngày (hoặc không được lưu lại có hệ thống lúc vừa đọc), dẫn đến tốn thời gian lục tìm, phải hỏi lại bạn/TA hoặc có nguy cơ trễ deadline.

- **Điều gì phải đúng để giả thuyết đứng vững:**
  1. Discord thực sự là kênh chính (hoặc kênh bắt buộc) mà học viên dùng để nhận ít nhất 1 trong 3 loại thông tin trên.
  2. Trong 7 ngày gần nhất, học viên thực sự gặp khó khăn lặp lại khi theo dõi hoặc tìm lại thông tin đó và đã phải dùng workaround hoặc chịu hậu quả cụ thể.

- **Điều gì có thể khiến nhóm sửa hoặc bác bỏ giả thuyết:**
  1. Nếu phần lớn học viên theo dõi lịch/deadline/tài liệu chủ yếu qua LMS hoặc kênh thông báo rất ít nhiễu trên Discord (không bị trôi tin) → **bác bỏ A**.
  2. Nếu học viên không bị trôi tin mà chỉ quên vì không có thói quen lưu sang lịch/công cụ cá nhân → **sửa giả thuyết từ A sang B**.
  3. Nếu chỉ có 1 trong 3 luồng (ví dụ chỉ *đường dẫn tài liệu*) gây pain rõ rệt → **thu hẹp phạm vi** bài toán cho Ngày 18–19.

### Solution Parking Lot *(Ít nhất 5 hướng, có hướng không dùng AI — cất lại, không mang vào phỏng vấn)*

| STT | Hướng giải quyết có thể có | AI / Không sử dụng AI |
| :---: | :--- | :---: |
| 1 | Chế độ tóm tắt cuối ngày lúc 21:00 gửi vào DM theo 3 mục (lịch học, deadline, link tài liệu) kèm link tin gốc *(directive ban đầu)* | **AI** |
| 2 | Lệnh hỏi đáp nhanh trên Discord (ví dụ `/tim-bai` hoặc hỏi bot *"deadline bài ngày 17 là khi nào?"*) trả về đúng tin nhắn gốc | **AI** |
| 3 | Bot tự phát hiện tin nhắn có ngày giờ/link tài liệu và gợi ý 1 chạm để đẩy thẳng sang Google Calendar hoặc Notion cá nhân | **AI** |
| 4 | Tạo 3 kênh chỉ-đọc (read-only) tách biệt `#lich-hoc`, `#deadline`, `#tai-lieu` trên Discord chỉ cho Giảng viên/TA đăng theo mẫu cố định | **Không sử dụng AI** |
| 5 | Dùng một bảng Notion / Google Sheet tổng hợp cố định (ghim ở đầu server) để TA cập nhật lịch học, deadline và link tài liệu theo từng ngày học | **Không sử dụng AI** |
