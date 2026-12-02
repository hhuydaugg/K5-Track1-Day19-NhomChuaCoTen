# K5 · Track 1 · Day 19 — Nhóm Chưa Có Tên

Danh sách thành viên: [TEAM.md](TEAM.md) · Phân công: [PHAN-CONG.md](PHAN-CONG.md)

Tài liệu: [Thiết kế 3 option](three-option-design-sheet.md) · [Link prototype](prototype-link.md) · [Tổng hợp 3 phiên test](group-feedback-synthesis.md) · [AI support log](ai-support-log.md)

## 1. Case của nhóm

**AI Tutor: Chấm nhanh bài nộp**, giữ nguyên từ ngày 17 ([repo Day17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen)).

> Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm “Nộp bài”, AI Tutor dùng bài làm, đề bài và rubric của giảng viên để: 1. Chấm sơ bộ theo từng tiêu chí của rubric. 2. Đánh dấu những chỗ chưa đạt ngay trong bài. 3. Gợi ý cách sửa cho từng chỗ. 4. Cho học viên chọn sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm.

## 2. Hypothesis Problem

> **Nháp của Huy để đọc ở Chặng 1, nhóm sửa và chốt rồi xoá dòng này.** Dựa trên Insight 1 và 2 của [Insight Summary ngày 17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen#insight-summary). Insight 3 (sai format nộp bài) để ngoài, vì đó là một problem khác.

Khi **vừa làm xong một bài có tính điểm và còn ít thời gian trước hạn nộp** *(Situation)*, **học viên đã hiểu đề nhưng chưa chắc bài mình đạt yêu cầu** *(User)* gặp khó khi **tự biết bài đã đạt từng tiêu chí của rubric hay chưa** *(Job)* bởi vì **họ không hình dung được một bài “đạt” trông thế nào, còn các cách kiểm tra hiện có (hỏi bạn, hỏi AI) không trả lời được câu này đủ sớm** *(Barrier)*, dẫn đến **nộp bài trong trạng thái không chắc chắn, hoặc phát hiện lỗi khi đã quá muộn để sửa, và bị trừ điểm đúng ở chỗ đã nghi ngờ** *(Consequence)*.

* **Bằng chứng từ Insight Summary ngày 17:**
  * P03: *“Bạn ấy sẽ nói là tầm tạm hoặc cũng được… nhưng mà tại vì bạn ấy cũng chưa làm xong nên là cũng không có chắc.”* P03 bị trừ điểm đúng ở phần ví dụ đã nghi ngờ.
  * P02: *“Nếu sửa prompt thì mình phải chạy lại file test, mà quá trình đó mất khoảng 40–50 phút. Vì vậy mình quyết định giữ nguyên.”*
* **Ẩn số then chốt buổi test cần trả lời:** khi biết bài chưa đạt ở đâu, học viên muốn tự đánh giá hay để AI đánh giá? Học viên có kiểm lại căn cứ khi AI nói sai hoặc không chắc không?

## 3. Three Solution Options

| Option | Cơ chế (1–2 câu) | Người phụ trách | Prototype |
| :---- | :---- | :---- | :---- |
| A | Học viên tự đối chiếu bài với checklist theo rubric; AI chỉ trả lời khi học viên bấm "Hỏi AI" ở một tiêu chí. | Nguyễn Hoàng Huy | [a.html](prototype/a.html) |
| B | Học viên bấm gọi AI chấm nháp toàn bộ rubric; AI trích căn cứ, gắn độ tin cậy và gợi ý sửa; học viên duyệt từng nhận định rồi tự quyết định nộp. | Vũ Gia Linh | [b.html](prototype/b.html) |
| C | AI tự kiểm tra cả bài khi bài được lưu nháp và tự đánh dấu chỗ chưa đạt; chỉ sửa bài khi học viên bấm Áp dụng, để học viên tự quyết hoặc nhờ TA ở tiêu chí AI không chắc, và không bao giờ tự nộp. | Nguyễn Huy Tấn | [c.html](prototype/c.html) |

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
