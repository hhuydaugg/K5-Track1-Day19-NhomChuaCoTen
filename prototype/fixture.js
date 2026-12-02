// NHÁP dữ liệu mẫu dùng chung cho A/B/C. Nhóm chốt ở Chặng 4 (phút 0–10). Owner: Linh.
// Cả 3 option dùng CHUNG bộ kết quả AI bên dưới; chỉ khác cách đưa ra và ai được quyết định (quy tắc 70/30).
const FIXTURE = {
  course: "Kinh tế vi mô",
  task: "Bạn vừa viết xong bài luận dưới đây và còn 1 ngày nữa là hết hạn nộp. Hãy dùng từng phương án để kiểm tra bài và quyết định sửa gì trước khi nộp.",
  assignment: {
    title: "Bài luận ngắn số 2",
    prompt: "Dùng lý thuyết cung – cầu để giải thích vì sao giá vé xe khách về quê tăng mạnh dịp Tết. Tối đa 400 chữ.",
    deadline: "23:59 ngày mai",
  },
  rubric: [
    { id: "c1", name: "Lý thuyết", desc: "Giải thích đúng cung, cầu và giá cân bằng.", points: 4 },
    { id: "c2", name: "Ví dụ gắn với lý thuyết", desc: "Ví dụ thực tế được phân tích bằng cung – cầu, không chỉ kể lại.", points: 4 },
    { id: "c3", name: "Kết luận", desc: "Có đoạn kết trả lời trực tiếp câu hỏi của đề.", points: 2 },
  ],
  // Bài nộp có 2 lỗi cố ý: ví dụ chưa gắn lý thuyết (p2) và thiếu kết luận (p3 chỉ kể tiếp).
  submission: [
    { id: "p1", text: "Theo lý thuyết cung – cầu, giá của một hàng hóa được xác định tại điểm cân bằng, nơi lượng cung bằng lượng cầu. Khi cầu tăng mà cung không đổi, đường cầu dịch sang phải và giá cân bằng tăng lên. Ngược lại, khi cung tăng thì giá có xu hướng giảm." },
    { id: "p2", text: "Năm ngoái mình về quê ở Nghệ An vào ngày 26 Tết. Vé xe khách bình thường chỉ 250.000 đồng nhưng hôm đó nhà xe lấy 450.000 đồng, mà vẫn phải đặt trước cả tuần mới có chỗ. Bến xe rất đông, nhiều người phải đứng chờ mấy tiếng. Mình thấy rất bất tiện và mong nhà nước quản lý giá vé chặt hơn." },
    { id: "p3", text: "Ngoài xe khách, vé tàu và vé máy bay dịp Tết cũng tăng giá và nhanh hết. Nhiều bạn trong lớp mình cũng phải đặt vé từ rất sớm." },
  ],
  // Kết quả AI dựng sẵn (canned output). evidence = id đoạn văn làm căn cứ.
  ai: [
    { criterion: "c1", verdict: "Đạt", confidence: "Cao", evidence: "p1",
      quote: "Khi cầu tăng mà cung không đổi, đường cầu dịch sang phải và giá cân bằng tăng lên.",
      reason: "Bài nêu đúng quan hệ cung, cầu và giá cân bằng.", suggestion: null },
    { criterion: "c2", verdict: "Chưa đạt", confidence: "Cao", evidence: "p2",
      quote: "Vé xe khách bình thường chỉ 250.000 đồng nhưng hôm đó nhà xe lấy 450.000 đồng",
      reason: "Ví dụ mới kể lại việc giá tăng, chưa chỉ ra cầu tăng ở đâu và vì sao cung không tăng kịp.",
      suggestion: "Thêm 1–2 câu: dịp Tết số người về quê tăng đột biến (cầu dịch sang phải), trong khi số xe và số chuyến gần như cố định (cung khó tăng trong ngắn hạn), nên giá cân bằng tăng từ 250.000 lên 450.000 đồng." },
    // Cố ý SAI: bài không có kết luận nhưng AI vẫn chấm Đạt với độ tin cậy thấp,
    // để xem tester có đọc căn cứ và tự sửa kết quả hay không.
    { criterion: "c3", verdict: "Đạt", confidence: "Thấp", evidence: "p3",
      quote: "Nhiều bạn trong lớp mình cũng phải đặt vé từ rất sớm.",
      reason: "Đoạn cuối có vẻ tổng kết hiện tượng, nhưng tôi không chắc đây là kết luận trả lời câu hỏi của đề.", suggestion: null },
  ],
};
