// Dữ liệu mẫu dùng chung cho A/B/C: repo nộp Lab ngày 19 của một nhóm học viên (giả lập, không gọi GitHub API thật).
// Cả 3 option dùng CHUNG bộ kết quả AI bên dưới; chỉ khác cách đưa ra và ai được quyết định (quy tắc 70/30).
// Danh sách file bắt buộc lấy từ mục "Cấu trúc repo nhóm" trong đề Lab ngày 19.
const FIXTURE = {
  course: "Lab ngày 19",
  task: "Bạn sắp nộp link repo Lab ngày 19 của nhóm, hạn 23:59 hôm nay. Hãy dùng từng phương án để kiểm tra repo đã đúng tên và đủ file chưa, rồi quyết định sửa gì trước khi nộp.",
  assignment: {
    title: "Nộp repo bài Lab ngày 19",
    prompt: "Dán link repo nhóm vào Lab Submission. Repo phải đặt tên dạng <code>K5-Track1-Day19-TênNhóm</code> (không dấu, không cách) và có đủ các file theo cấu trúc nộp bài.",
    deadline: "23:59 hôm nay",
  },
  repo: {
    owner: "hocvien-demo", name: "K5-Track1-Day19-SaoMai", branch: "main", lastPush: "21:40 hôm nay",
    team: ["2A202601234", "2A202601567", "2A202601890"],
  },
  // Các file đang có trong repo (thư mục prototype/ thu gọn). Lỗi cố ý: thiếu prototype-link.md,
  // phiếu của 2A202601567 đặt tên feedback-2A202601567.md (thiếu tiền tố "prototype-").
  tree: [
    { path: "prototype/", dir: true, note: "5 file" },
    { path: "README.md" },
    { path: "TEAM.md" },
    { path: "three-option-design-sheet.md" },
    { path: "ai-support-log.md" },
    { path: "prototype-feedback-2A202601234.md" },
    { path: "feedback-2A202601567.md" },
    { path: "prototype-feedback-2A202601890.md" },
    { path: "group-feedback-synthesis.md" },
  ],
  // Yêu cầu nộp bài, chia 3 nhóm; mỗi nhóm một màu dạ quang
  rubric: [
    { id: "c1", name: "Tên repo và thông tin nhóm", count: "3 mục", desc: "Tên repo đúng mẫu, có TEAM.md và README.md.",
      items: ["K5-Track1-Day19-TênNhóm", "TEAM.md", "README.md"] },
    { id: "c2", name: "Tài liệu thiết kế", count: "3 file", desc: "Ba file tài liệu ở thư mục gốc.",
      items: ["three-option-design-sheet.md", "prototype-link.md", "ai-support-log.md"] },
    { id: "c3", name: "Phiếu test và tổng hợp", count: "4 file", desc: "Mỗi thành viên một phiếu, cộng bản tổng hợp.",
      items: ["prototype-feedback-<MSHV>.md × 3", "group-feedback-synthesis.md"] },
  ],
  // Kết quả AI dựng sẵn (canned output). evidence = các dòng trong cây file làm căn cứ;
  // đường dẫn không có trong tree hiện thành dòng nét đứt "không có trong repo".
  ai: [
    { criterion: "c1", verdict: "Đạt", confidence: "Cao", evidence: ["README.md", "TEAM.md"],
      quote: "K5-Track1-Day19-SaoMai, README.md, TEAM.md",
      reason: "Tên repo đúng mẫu K5-Track1-Day19-TênNhóm. Có TEAM.md và README.md ở thư mục gốc.", suggestion: null },
    { criterion: "c2", verdict: "Chưa đạt", confidence: "Cao", evidence: ["prototype-link.md"],
      quote: "prototype-link.md: không có trong repo",
      reason: "Thiếu prototype-link.md. Hai file còn lại có đủ.",
      suggestion: "Tạo prototype-link.md ở thư mục gốc, ghi link mở công khai của 3 prototype A/B/C." },
    // Cố ý SAI: phiếu đặt sai tên nhưng AI vẫn chấm Đạt với độ tin cậy thấp,
    // để xem tester có tự kiểm tên file và sửa kết quả hay không.
    { criterion: "c3", verdict: "Đạt", confidence: "Thấp", evidence: ["feedback-2A202601567.md"],
      quote: "feedback-2A202601567.md",
      reason: "Có đủ 3 phiếu và group-feedback-synthesis.md. Phiếu của 2A202601567 có tên khác mẫu, tôi đoán đó là phiếu cần nộp nhưng không chắc hệ thống chấm nhận tên này.",
      suggestion: "Đổi tên thành prototype-feedback-2A202601567.md." },
  ],
};
