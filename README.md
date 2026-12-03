# K5 · Track 1 · Day 19 — Nhóm Chưa Có Tên

Danh sách thành viên: [TEAM.md](TEAM.md) · Phân công: [PHAN-CONG.md](PHAN-CONG.md)

Tài liệu: [Thiết kế 3 option](three-option-design-sheet.md) · [Link prototype](prototype-link.md) · [Tổng hợp 3 phiên test](group-feedback-synthesis.md) · [AI support log](ai-support-log.md)

## 1. Case của nhóm

**AI Tutor: Chấm nhanh bài nộp**, giữ nguyên từ ngày 17 ([repo Day17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen)).

> Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm “Nộp bài”, AI Tutor dùng bài làm, đề bài và rubric của giảng viên để: 1. Chấm sơ bộ theo từng tiêu chí của rubric. 2. Đánh dấu những chỗ chưa đạt ngay trong bài. 3. Gợi ý cách sửa cho từng chỗ. 4. Cho học viên chọn sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm.

## 2. Hypothesis Problem

> **Đổi hướng ngày 3/12 (nháp của Huy, nhóm xác nhận rồi xoá dòng này).** Hypothesis chuyển sang Insight 3 của [Insight Summary ngày 17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen#insight-summary): nộp sai format hoặc cấu trúc vì hướng dẫn nộp bài không nhất quán. Insight 1–2 (không biết bài đã đủ tốt chưa) để lại cho vòng sau.

Khi **chuẩn bị nộp link repo bài lab trước hạn** *(Situation)*, **học viên nộp bài qua repo GitHub** *(User)* gặp khó khi **tự kiểm tra repo đã đúng tên và đủ file theo cấu trúc nộp bài chưa** *(Job)* bởi vì **hướng dẫn nộp bài trên LMS và README không nhất quán, còn tự dò bằng mắt hay nhờ AI chung chung thì dễ sót tên file** *(Barrier)*, dẫn đến **nộp sai tên repo hoặc thiếu file, bài không được chấm, gần như 0 điểm hoặc phải làm đơn xin nộp lại** *(Consequence)*.

* **Bằng chứng từ Insight Summary ngày 17:**
  * P01: *“Nếu nộp sai form thì không được chấm, dẫn đến kết quả không tốt và hầu như là 0 điểm.”* Ở bài LP 1, P01 đặt sai tên repo và phải gửi đơn xin chương trình tạo lại repo.
  * P02 kiểm tra “còn thiếu file nào không, tên file đã đúng chưa” sau mỗi checkpoint, bằng agent và bằng tay.
* **Ẩn số then chốt buổi test cần trả lời:** khi kiểm repo, học viên muốn tự đối chiếu hay để AI tự kiểm mỗi lần push? Khi AI nói “Đạt” nhưng không chắc (file đặt sai tên), học viên có tự kiểm lại tên file không?

## 3. Three Solution Options

| Option | Cơ chế (1–2 câu) | Người phụ trách | Prototype |
| :---- | :---- | :---- | :---- |
| A | Học viên tự đối chiếu cây file của repo với checklist yêu cầu nộp bài; AI chỉ trả lời khi học viên bấm "Hỏi AI" ở một nhóm yêu cầu. | Nguyễn Hoàng Huy | [a.html](prototype/a.html) |
| B | Học viên bấm cho AI kiểm cả repo; AI chỉ ra file thiếu hoặc sai tên, gắn độ tin cậy và gợi ý sửa; học viên duyệt từng nhận định rồi tự quyết định nộp link. | Vũ Gia Linh | [b.html](prototype/b.html) |
| C | AI tự kiểm repo mỗi lần học viên dán link hoặc push và tự đánh dấu file thiếu hoặc sai tên; chỉ tạo file khi học viên bấm Áp dụng, để học viên tự quyết hoặc nhờ TA ở mục AI không chắc, và không bao giờ tự nộp link. | Nguyễn Huy Tấn | [c.html](prototype/c.html) |

Link công khai: xem [prototype-link.md](prototype-link.md).

## 4. Đóng góp của từng thành viên

### Nguyễn Hoàng Huy — 2A202603410 (Option A, test với P01)

…

### Vũ Gia Linh — 2A202603677 (Option B, test với P02)

…

### Nguyễn Huy Tấn — 2A202603925 (Option C, test với P03)

…

## 5. Dữ liệu kiểm thử và bài học

* **Phiên của Huy (P01):** … · [phiếu ghi](prototype-feedback-2A202603410.md)
* **Phiên của Linh (P02):** … · [phiếu ghi](prototype-feedback-2A202603677.md)
* **Phiên của Tấn (P03):** … · [phiếu ghi](prototype-feedback-2A202603925.md)
* **Bảng tổng hợp 3 phiên:** [group-feedback-synthesis.md](group-feedback-synthesis.md)
* **Next Change:** …
* **Still Unproven:** …

## 6. AI Support Log

…

Chi tiết: [ai-support-log.md](ai-support-log.md)
