# Three-Option Design Sheet · Nhóm Chưa Có Tên

Nháp A/B/C ban đầu nằm ở [PHAN-CONG.md](PHAN-CONG.md), mục 5. Bản nhóm chốt ghi ở file này.

## 1. Comparison Contract (Chặng 2 · Linh ghi)

> Bản nháp lấy từ [PHAN-CONG.md](PHAN-CONG.md) mục 5, chờ cả nhóm chốt hoặc sửa ở Chặng 2.

### 70% giữ nguyên cho cả A/B/C

| Thành phần | Quyết định chung |
| :---- | :---- |
| Target User | Học viên vừa làm xong một bài có tính điểm nhưng chưa chắc bài đã đạt rubric. |
| Situation | Còn khoảng 1 ngày nữa là hết hạn nộp. |
| Task | Kiểm tra bài và quyết định sửa gì trước khi nộp. |
| Desired Outcome | Biết bài còn chưa đạt tiêu chí nào và quyết định kịp trước hạn: sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm. |
| Content / Data Fixture | [prototype/fixture.js](prototype/fixture.js): 1 đề bài, rubric 3 tiêu chí, 1 bài nộp mẫu có 2 lỗi cố ý (ví dụ chưa gắn lý thuyết, thiếu kết luận) và một bộ kết quả AI dựng sẵn dùng chung, trong đó tiêu chí "Kết luận" bị AI chấm sai (Đạt, độ tin cậy Thấp). |

### 30% khác nhau giữa A/B/C

Cột A: nháp của Huy theo prototype `a.html`, nhóm soát ở Chặng 2–3.

| Tiêu chí | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| Solution Mechanism | Học viên tự đối chiếu bài với rubric theo checklist, có ví dụ đạt / chưa đạt. AI là trợ lý tại chỗ, chỉ trả lời cho một tiêu chí khi được hỏi. | AI chấm nháp toàn bộ rubric, đánh dấu chỗ chưa đạt và gợi ý sửa; học viên duyệt từng nhận định | AI tự chạy khi bài được lưu nháp, tự sửa phần format, hỏi trước khi sửa nội dung, chuyển TA tiêu chí không chắc |
| User Action | Tự chọn Đạt / Chưa đạt / Chưa chắc cho từng tiêu chí, tự quyết có hỏi AI không, chốt sửa bài hay nộp. | Đọc từng nhận định, chọn Đồng ý / Đổi kết quả / Bỏ qua, rồi quyết định nộp | Đọc thông báo của AI, duyệt hoặc hoàn tác thay đổi |
| AI Action | Khi được hỏi: đưa nhận định cho đúng tiêu chí đó, kèm đoạn trích căn cứ, độ tin cậy và gợi ý sửa. Không tự điền vào checklist. | Chấm cả rubric, trích căn cứ, gắn độ tin cậy, gợi ý sửa; không tự sửa bài, không tự nộp | Chạy nền, tự sửa format, hỏi trước khi sửa nội dung, không tự nộp |
| Trigger | Người bấm “Hỏi AI về tiêu chí này”. | Người bấm (gọi AI chấm cả bài) | AI tự kích hoạt |
| Primary Trade-off | Học viên hiểu rubric và giữ toàn quyền quyết định, đổi lại tốn thời gian đọc và tự đánh giá. | Nhanh và có lý do, nhưng dễ tin AI mà không kiểm tra | Ít công nhất và phát hiện lỗi sớm, nhưng khó biết AI dựa vào đâu |

**Vị trí trên phổ tự trị:** A = thấp (in-line copilot, user-led, AI chỉ gợi ý khi được hỏi); B = trung bình (co-creation: AI phác thảo bản chấm đầu tiên, người duyệt và quyết định); C = cao (AI-initiated with review, AI tự chạy và tự sửa một phần, có chuyển TA khi AI không chắc). Cả ba cùng một người dùng, một nhiệm vụ, một đích đến.

### Distance Check

Viết mà không nhắc tới màu sắc, bố cục hay câu chữ giao diện.

* Option A khác Option B ở chỗ: ở A người dùng là bên đánh giá bài còn AI chỉ trả lời khi được hỏi; ở B AI đưa ra đánh giá cả bài trước và người dùng đóng vai người duyệt kết quả đó.
* Option B khác Option C ở chỗ: ở B mọi bước của AI diễn ra sau khi người dùng bấm và mọi nhận định đều chờ người dùng duyệt; ở C AI tự kích hoạt và tự thực hiện một số thay đổi (format) trước khi người dùng thấy, còn phần AI không chắc được chuyển cho TA.
* Option A khác Option C ở chỗ: ở A mọi hành động bắt đầu từ người dùng và AI không chủ động; ở C AI là bên khởi động và có quyền tự sửa một phần, người dùng chủ yếu duyệt hoặc hoàn tác.

## 2. Human–AI Decision Table (Chặng 3 · Tấn ghép)

| Trụ cột | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng ghi chú đầu panel: AI chỉ trả lời khi bạn hỏi, không tự chấm cả bài, không sửa bài, có thể sai. Nút ghi rõ phạm vi “về tiêu chí này”. | Màn hình đầu ghi rõ AI chỉ chấm nháp, quyết định cuối là của học viên; mỗi nhận định có nhãn độ tin cậy nên học viên thấy AI có lúc không chắc. | … |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Ask.** Nhận định của AI chỉ vào checklist khi học viên bấm “Dùng nhận định này”. Lý do: quyết định nộp hay sửa ảnh hưởng tới điểm, nếu AI tự điền sai thì học viên nộp bài kém mà không biết. | AI Act ở phần chấm và đề xuất (chỉ sau khi học viên bấm gọi AI chấm nháp), Don't Act với việc sửa bài và nộp bài. Mỗi nhận định chờ người dùng Đồng ý / Đổi / Bỏ qua; Ask vì chấm điểm có thể sai và hậu quả là nộp sai. | … |
| 3. Evidence: căn cứ trích dẫn và độ bất định hiện ra sao? | Mỗi nhận định kèm câu trích nguyên văn và highlight đoạn đó trong bài. Có nhãn “Độ tin cậy: Cao/Thấp”. Khi Thấp thì hiện câu “AI không chắc ở tiêu chí này, bạn nên tự đọc lại…”. | Mỗi tiêu chí kèm lý do, đoạn trích làm căn cứ (bấm "Xem căn cứ" thì đoạn bài được tô sáng) và nhãn Độ tin cậy Cao/Thấp. Tiêu chí "Kết luận" có độ tin cậy Thấp và lý do thừa nhận AI không chắc. | … |
| 4. Control & Recovery: người dùng Edit/Undo/Stop và phục hồi khi AI sai bằng cách nào? | Bỏ qua câu trả lời; đổi lại lựa chọn bất cứ lúc nào (kể cả sau khi đã dùng nhận định của AI); quay lại từ màn tổng kết; Làm lại từ đầu. AI hỏng hoàn toàn thì checklist và ví dụ vẫn dùng được, không mất gì. | Đổi kết quả thành Đạt/Chưa đạt, Bỏ qua gợi ý, Hoàn tác từng quyết định và Hoàn tác lựa chọn nộp; có lối thoát "Giữ bản đã nộp để TA chấm" khi không tin kết quả AI. | … |

**Feedback & Data check** (chỉ điền nếu có tính năng ghi nhớ hoặc học từ phản hồi): …

## 3. Kịch bản test (Chặng 5 · Tấn viết, Huy và Linh soát)

* **Context Question:** “Gần đây bạn có từng gặp khó khăn khi … không?”
* **Outcome Task:** “Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để …”
* **Thứ tự luân phiên:** P01: A → B → C · P02: B → C → A · P03: C → A → B
* **Lời mở đầu và 3 câu hỏi so sánh:** dùng nguyên văn trong tab Chặng 6 của doc đề bài.
* **7 hành vi cần quan sát:** First Action · Hesitation · Evidence Read / Ignored · Misunderstanding · Help Needed · Correction / Recovery · Selected Option & Trade-offs
