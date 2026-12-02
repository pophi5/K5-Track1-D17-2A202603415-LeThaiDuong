// Shared 70% Invariant Data Fixture — Lab Day 19 (LeThaiDuong)
// Cả 3 Option A, B, C dùng chung đúng bộ 6 tin nhắn mẫu và tên kênh thật của server lớp.

window.LAB19_FIXTURE = {
  scenario: {
    timeLabel: "Thứ Năm · 21:00",
    course: "[L34] AI20K Build Phase - Cohort 5",
    taskText:
      "Nhiệm vụ: Tìm đúng link dataset bản mới nhất, kiểm tra mục yêu cầu vừa được Labcoach sửa trong thread và xác nhận hạn nộp chính xác cho Lab Tuần 4."
  },
  channels: [
    { id: "thong-bao", group: "#Build", name: "📢 -thông-báo", desc: "Thông báo chính thức từ Giảng viên / Labcoach", muted: false },
    { id: "hoi-dap-lab", group: "CỘNG ĐỒNG", name: "🙋 -hỏi-đáp", desc: "Hỏi đáp bài tập & báo lỗi dữ liệu", muted: true },
    { id: "chat-buoi-hoc", group: "CỘNG ĐỒNG", name: "💬 -chung", desc: "Trao đổi chung của lớp (nhiều tin nhắn)", muted: true }
  ],
  messages: [
    {
      id: "msg-1",
      channel: "thong-bao",
      author: "Labcoach Minh",
      role: "Labcoach",
      avatar: "LM",
      time: "Hôm nay · 09:00",
      text: "Chào cả lớp, đề <strong>Lab Tuần 4: Phân tích dữ liệu người dùng</strong> đã mở. Tải dữ liệu tại <span class='link-fake'>drive.google.com/dataset_v1.csv</span>. Hạn nộp chính thức: <strong>23:59 thứ Sáu</strong>.",
      thread: {
        id: "msg-2",
        count: "12 bình luận trong thread",
        author: "Labcoach Minh",
        role: "Labcoach",
        time: "Hôm nay · 14:20",
        text: "Cập nhật nhỏ cho <strong>Mục 3</strong> của đề Lab Tuần 4: Các bạn <strong>đổi cột phân tích sang dữ liệu sau khi lọc nhiễu</strong> nhé (bỏ bước cũ trong file PDF sáng nay)."
      }
    },
    {
      id: "msg-3",
      channel: "hoi-dap-lab",
      author: "Tuấn Anh (HV)",
      role: "Học viên",
      avatar: "TA",
      time: "Hôm nay · 16:05",
      text: "Anh ơi em chạy file <code>dataset_v1.csv</code> sáng nay bị báo lỗi <code>KeyError: missing_col</code> ở dòng 14 ạ, có bạn nào bị giống em không?"
    },
    {
      id: "msg-4",
      channel: "hoi-dap-lab",
      author: "Labcoach Minh",
      role: "Labcoach",
      avatar: "LM",
      time: "Hôm nay · 16:30",
      text: "Sorry cả lớp, bản v1 bị thiếu 1 cột header. Anh vừa up bản đã sửa lỗi tại đây nhé: <span class='link-fake'>drive.google.com/dataset_v2_fixed.csv</span> — các bạn dùng bản mới này để chạy code nha!"
    },
    {
      id: "msg-5",
      channel: "chat-buoi-hoc",
      author: "Lớp thảo luận (15 tin nhắn)",
      role: "Học viên",
      avatar: "HV",
      time: "Hôm nay · 17:45 – 18:05",
      text: "<em>[15 tin nhắn trao đổi bài tập, hỏi cài thư viện Python, chia sẻ ảnh màn hình lỗi...]</em>"
    },
    {
      id: "msg-6",
      channel: "chat-buoi-hoc",
      author: "Khánh Linh (HV)",
      role: "Học viên",
      avatar: "KL",
      time: "Hôm nay · 18:10",
      text: "Mọi người ơi hình như bài Lab Tuần 4 được dời hạn nộp sang thứ Bảy đúng không nhỉ? Nãy mình nghe loáng thoáng thế."
    },
    {
      id: "msg-7",
      channel: "chat-buoi-hoc",
      author: "Labcoach Minh",
      role: "Labcoach",
      avatar: "LM",
      time: "Hôm nay · 19:00",
      text: "Gửi cả lớp link slide ôn tập buổi tối nay: <span class='link-fake'>drive.google.com/slide-on-tap-tuan4.pdf</span>."
    }
  ]
};
