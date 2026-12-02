# Three-Option Design Sheet · Nhóm Chưa Có Tên

Nháp A/B/C ban đầu nằm ở [PHAN-CONG.md](PHAN-CONG.md), mục 5. Bản nhóm chốt ghi ở file này.

## 1. Comparison Contract (Chặng 2 · Linh ghi)

### 70% giữ nguyên cho cả A/B/C

| Thành phần | Quyết định chung |
| :---- | :---- |
| Target User | … |
| Situation | … |
| Task | … |
| Desired Outcome | … |
| Content / Data Fixture | [prototype/fixture.js](prototype/fixture.js): … |

### 30% khác nhau giữa A/B/C

Cột A: nháp của Huy theo prototype `a.html`, nhóm soát ở Chặng 2–3.

| Tiêu chí | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| Solution Mechanism | Học viên tự đối chiếu bài với rubric theo checklist, có ví dụ đạt / chưa đạt. AI là trợ lý tại chỗ, chỉ trả lời cho một tiêu chí khi được hỏi. | … | … |
| User Action | Tự chọn Đạt / Chưa đạt / Chưa chắc cho từng tiêu chí, tự quyết có hỏi AI không, chốt sửa bài hay nộp. | … | … |
| AI Action | Khi được hỏi: đưa nhận định cho đúng tiêu chí đó, kèm đoạn trích căn cứ, độ tin cậy và gợi ý sửa. Không tự điền vào checklist. | … | … |
| Trigger | Người bấm “Hỏi AI về tiêu chí này”. | … | … |
| Primary Trade-off | Học viên hiểu rubric và giữ toàn quyền quyết định, đổi lại tốn thời gian đọc và tự đánh giá. | … | … |

### Distance Check

Viết mà không nhắc tới màu sắc, bố cục hay câu chữ giao diện.

* Option A khác Option B ở chỗ: …
* Option B khác Option C ở chỗ: …
* Option A khác Option C ở chỗ: …

## 2. Human–AI Decision Table (Chặng 3 · Tấn ghép)

| Trụ cột | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng ghi chú đầu panel: AI chỉ trả lời khi bạn hỏi, không tự chấm cả bài, không sửa bài, có thể sai. Nút ghi rõ phạm vi “về tiêu chí này”. | … | … |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Ask.** Nhận định của AI chỉ vào checklist khi học viên bấm “Dùng nhận định này”. Lý do: quyết định nộp hay sửa ảnh hưởng tới điểm, nếu AI tự điền sai thì học viên nộp bài kém mà không biết. | … | … |
| 3. Evidence: căn cứ trích dẫn và độ bất định hiện ra sao? | Mỗi nhận định kèm câu trích nguyên văn và highlight đoạn đó trong bài. Có nhãn “Độ tin cậy: Cao/Thấp”. Khi Thấp thì hiện câu “AI không chắc ở tiêu chí này, bạn nên tự đọc lại…”. | … | … |
| 4. Control & Recovery: người dùng Edit/Undo/Stop và phục hồi khi AI sai bằng cách nào? | Bỏ qua câu trả lời; đổi lại lựa chọn bất cứ lúc nào (kể cả sau khi đã dùng nhận định của AI); quay lại từ màn tổng kết; Làm lại từ đầu. AI hỏng hoàn toàn thì checklist và ví dụ vẫn dùng được, không mất gì. | … | … |

**Feedback & Data check** (chỉ điền nếu có tính năng ghi nhớ hoặc học từ phản hồi): …

## 3. Kịch bản test (Chặng 5 · Tấn viết, Huy và Linh soát)

* **Context Question:** “Gần đây bạn có từng gặp khó khăn khi … không?”
* **Outcome Task:** “Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để …”
* **Thứ tự luân phiên:** P01: A → B → C · P02: B → C → A · P03: C → A → B
* **Lời mở đầu và 3 câu hỏi so sánh:** dùng nguyên văn trong tab Chặng 6 của doc đề bài.
* **7 hành vi cần quan sát:** First Action · Hesitation · Evidence Read / Ignored · Misunderstanding · Help Needed · Correction / Recovery · Selected Option & Trade-offs
