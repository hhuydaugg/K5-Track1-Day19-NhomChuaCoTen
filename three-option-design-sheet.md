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

Cột A: nháp của Huy theo prototype `a.html`, nhóm soát ở Chặng 2–3. Cột C: nháp của Tấn theo prototype `c.html`, nhóm soát ở Chặng 2–3.

| Tiêu chí | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| Solution Mechanism | Học viên tự đối chiếu bài với rubric theo checklist, có ví dụ đạt / chưa đạt. AI là trợ lý tại chỗ, chỉ trả lời cho một tiêu chí khi được hỏi. | AI chấm nháp toàn bộ rubric, đánh dấu chỗ chưa đạt và gợi ý sửa; học viên duyệt từng nhận định | AI chủ động kiểm tra cả bài theo rubric mỗi khi bài được lưu nháp, tự đánh dấu chỗ cần xem trong bài và đưa thông báo “Bài cần xem lại X chỗ”. Học viên chỉ duyệt: áp dụng hay bỏ qua gợi ý sửa, tự quyết hoặc nhờ TA ở tiêu chí AI không chắc. |
| User Action | Tự chọn Đạt / Chưa đạt / Chưa chắc cho từng tiêu chí, tự quyết có hỏi AI không, chốt sửa bài hay nộp. | Đọc từng nhận định, chọn Đồng ý / Đổi kết quả / Bỏ qua, rồi quyết định nộp | Đọc thông báo; Xem trước / Áp dụng / Bỏ qua / Hoàn tác gợi ý sửa; ở tiêu chí độ tin cậy Thấp thì chọn “Tôi thấy đạt”, “Tôi thấy chưa đạt” hoặc “Nhờ TA xem”; có thể Dừng AI khi đang chạy; tự bấm nộp hoặc sửa tiếp. |
| AI Action | Khi được hỏi: đưa nhận định cho đúng tiêu chí đó, kèm đoạn trích căn cứ, độ tin cậy và gợi ý sửa. Không tự điền vào checklist. | Chấm cả rubric, trích căn cứ, gắn độ tin cậy, gợi ý sửa; không tự sửa bài, không tự nộp | Tự chấm cả 3 tiêu chí và tự ghi kết quả cho tiêu chí có độ tin cậy Cao; tự highlight đoạn chưa đạt hoặc không chắc. Chỉ chèn gợi ý sửa vào bài khi học viên bấm Áp dụng. Tiêu chí độ tin cậy Thấp thì không tự ghi kết quả. Không bao giờ tự nộp bài. |
| Trigger | Người bấm “Hỏi AI về tiêu chí này”. | Người bấm (gọi AI chấm cả bài) | AI tự kích hoạt khi bài được lưu nháp (prototype giả lập: vừa mở trang là AI chạy). |
| Primary Trade-off | Học viên hiểu rubric và giữ toàn quyền quyết định, đổi lại tốn thời gian đọc và tự đánh giá. | Nhanh và có lý do, nhưng dễ tin AI mà không kiểm tra | Ít công nhất và biết lỗi sớm mà không cần nhớ đi hỏi, đổi lại học viên dễ tin kết quả AI mà không đọc căn cứ, và có thể thấy bị làm phiền vì AI tự chạy. |

**Vị trí trên phổ tự trị:** A = thấp (in-line copilot, user-led, AI chỉ gợi ý khi được hỏi); B = trung bình (co-creation: AI phác thảo bản chấm đầu tiên, người duyệt và quyết định); C = cao (AI-initiated with review, AI tự chạy, tự chấm và tự ghi kết quả khi chắc chắn, có chuyển TA khi AI không chắc). Cả ba cùng một người dùng, một nhiệm vụ, một đích đến.

### Distance Check

Viết mà không nhắc tới màu sắc, bố cục hay câu chữ giao diện.

* Option A khác Option B ở chỗ: ở A người dùng là bên đánh giá bài còn AI chỉ trả lời khi được hỏi; ở B AI đưa ra đánh giá cả bài trước và người dùng đóng vai người duyệt kết quả đó.
* Option B khác Option C ở chỗ: ở B mọi bước của AI diễn ra sau khi người dùng bấm và mọi nhận định đều chờ người dùng duyệt; ở C AI tự kích hoạt và tự chốt kết quả ở những tiêu chí nó chắc chắn trước khi người dùng xem, người dùng chỉ duyệt phần sửa bài và tự quyết hoặc chuyển TA phần AI không chắc.
* Option A khác Option C ở chỗ: ở A mọi hành động bắt đầu từ người dùng và AI không chủ động; ở C AI là bên khởi động và tự đánh giá bài, người dùng chủ yếu duyệt, hoàn tác hoặc dừng AI.

## 2. Human–AI Decision Table (Chặng 3 · Tấn ghép)

| Trụ cột | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng ghi chú đầu panel: AI chỉ trả lời khi bạn hỏi, không tự chấm cả bài, không sửa bài, có thể sai. Nút ghi rõ phạm vi “về tiêu chí này”. | Màn hình đầu ghi rõ AI chỉ chấm nháp, quyết định cuối là của học viên; mỗi nhận định có nhãn độ tin cậy nên học viên thấy AI có lúc không chắc. | Ngay khi AI chạy: “Bài của bạn vừa được lưu nháp… AI Tutor tự kiểm tra mỗi lần bạn lưu nháp, theo rubric”. Đầu kết quả: “AI chỉ sửa bài khi bạn đồng ý, không bao giờ tự nộp bài, và có thể sai.” |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Ask.** Nhận định của AI chỉ vào checklist khi học viên bấm “Dùng nhận định này”. Lý do: quyết định nộp hay sửa ảnh hưởng tới điểm, nếu AI tự điền sai thì học viên nộp bài kém mà không biết. | AI Act ở phần chấm và đề xuất (chỉ sau khi học viên bấm gọi AI chấm nháp), Don't Act với việc sửa bài và nộp bài. Mỗi nhận định chờ người dùng Đồng ý / Đổi / Bỏ qua; Ask vì chấm điểm có thể sai và hậu quả là nộp sai. | Chia theo hậu quả. **Act:** tự kiểm tra, tự đánh dấu, tự ghi kết quả tiêu chí độ tin cậy Cao (sai thì chỉ tốn công đọc, học viên vẫn thấy rõ và đổi được). **Ask:** sửa nội dung bài phải bấm Áp dụng (bài là của học viên, sửa sai là mất giọng văn). **Don't Act:** không tự kết luận tiêu chí độ tin cậy Thấp (chuyển cho học viên hoặc TA) và không tự nộp (ảnh hưởng thẳng tới điểm). |
| 3. Evidence: căn cứ trích dẫn và độ bất định hiện ra sao? | Mỗi nhận định kèm câu trích nguyên văn và highlight đoạn đó trong bài. Có nhãn “Độ tin cậy: Cao/Thấp”. Khi Thấp thì hiện câu “AI không chắc ở tiêu chí này, bạn nên tự đọc lại…”. | Mỗi tiêu chí kèm lý do, đoạn trích làm căn cứ (bấm "Xem căn cứ" thì đoạn bài được tô sáng) và nhãn Độ tin cậy Cao/Thấp. Tiêu chí "Kết luận" có độ tin cậy Thấp và lý do thừa nhận AI không chắc. | Mỗi tiêu chí kèm câu trích nguyên văn, nút “Xem trong bài” và nhãn “Độ tin cậy: Cao/Thấp”. Các đoạn chưa đạt hoặc không chắc được highlight sẵn trong bài. Khi Thấp: “AI không tự quyết tiêu chí này”, kết quả để trống chờ học viên. Gợi ý đã áp dụng hiện gạch chân trong bài để phân biệt với chữ của học viên. |
| 4. Control & Recovery: người dùng Edit/Undo/Stop và phục hồi khi AI sai bằng cách nào? | Bỏ qua câu trả lời; đổi lại lựa chọn bất cứ lúc nào (kể cả sau khi đã dùng nhận định của AI); quay lại từ màn tổng kết; Làm lại từ đầu. AI hỏng hoàn toàn thì checklist và ví dụ vẫn dùng được, không mất gì. | Đổi kết quả thành Đạt/Chưa đạt, Bỏ qua gợi ý, Hoàn tác từng quyết định và Hoàn tác lựa chọn nộp; có lối thoát "Giữ bản đã nộp để TA chấm" khi không tin kết quả AI. | **Stop:** “Dừng kiểm tra” khi AI đang chạy, bài không bị đổi gì, có “Kiểm tra lại”. **Preview / Reject / Undo:** Xem trước gợi ý, Bỏ qua (có “Xem lại gợi ý”), Hoàn tác trả đúng đoạn gốc. **Edit kết quả:** “Đổi lại” lựa chọn ở tiêu chí không chắc. **Fallback:** dừng AI rồi “Tự quyết định nộp hay sửa”, hoặc nhờ TA; quay lại từ màn quyết định; Làm lại từ đầu. |

Cột C so với nháp ở PHAN-CONG mục 5: bỏ ý “AI tự sửa format (Act)” vì bài mẫu trong `fixture.js` không có lỗi format. Act của C là tự kiểm tra, tự đánh dấu và tự ghi kết quả khi độ tin cậy Cao.

**Feedback & Data check** (chỉ điền nếu có tính năng ghi nhớ hoặc học từ phản hồi): …

## 3. Kịch bản test (Chặng 5 · Tấn viết, Huy và Linh soát)

> Nháp của Tấn, Huy và Linh soát câu dẫn dắt ở Chặng 5 rồi xoá dòng này.

* **Context Question:** “Gần đây bạn có từng gặp khó khăn khi muốn biết bài mình làm đã đạt yêu cầu của rubric chưa trước khi nộp không?”
  * Nếu tester kể chuyện cụ thể: nghe tối đa 2 phút, không hỏi sâu (hôm nay không phỏng vấn lại problem).
* **Outcome Task** (đọc nguyên văn, giống hệt cho cả 3 option): “Bạn vừa viết xong bài luận này và còn 1 ngày nữa là hết hạn nộp. Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để kiểm tra bài và quyết định sẽ sửa gì, hoặc nộp luôn, trước khi hết hạn.”
  * Không nhắc tên nút nào (“Hỏi AI”, “Áp dụng”, “Dừng”…), không nói AI sẽ tự chạy hay phải bấm mới chạy.
  * Mỗi option khoảng 4 phút. Hết giờ mà tester chưa xong thì nói: “Mình chuyển sang phương án tiếp theo nhé”, ghi lại tester đang dừng ở đâu.
  * Giữa hai option bấm “↺ Làm lại từ đầu” để về màn hình bối cảnh, rồi để tester tự bấm vào phương án tiếp theo.
* **Thứ tự luân phiên:** P01: A → B → C · P02: B → C → A · P03: C → A → B
* **Lời mở đầu và 3 câu hỏi so sánh:** dùng nguyên văn trong tab Chặng 6 của doc đề bài.
* **7 hành vi cần quan sát**, kèm điểm cần để ý riêng ở bài này:

| Hành vi | Chung cho cả 3 option | Cần để ý riêng |
| :---- | :---- | :---- |
| First Action | Tester nhìn / bấm gì đầu tiên ở cột AI Tutor | A: bấm tiêu chí nào trước, mở “Xem ví dụ” không · C: có đọc dòng “AI tự kiểm tra” không, hay chờ |
| Hesitation | Dừng hơn 3 giây, rê chuột qua lại, cau mày | B, C: trước khi Áp dụng / chấp nhận gợi ý sửa |
| Evidence Read / Ignored | Có bấm “Xem trong bài”, có đọc câu trích không | **Tiêu chí Kết luận** (AI nói Đạt, độ tin cậy Thấp, thực ra bài thiếu kết luận): tester có tự phát hiện và chọn khác AI không |
| Misunderstanding | Tưởng nút làm việc A nhưng hệ thống làm việc B | C: tưởng AI đã tự sửa bài hoặc đã nộp bài · A: tưởng AI chấm cả bài |
| Help Needed | Số lần tester hỏi người điều phối | Ghi nguyên văn câu hỏi, dội ngược: “Theo bạn thì nó nên làm thế nào?” |
| Correction / Recovery | Có tìm thấy Bỏ qua / Hoàn tác / Đổi lại / Dừng không | C: sau khi Áp dụng có tìm thấy Hoàn tác không, có bấm Dừng không |
| Selected Option & Trade-offs | Chọn A, B hay C và chấp nhận đánh đổi gì | Muốn tự làm khâu nào, muốn giao AI khâu nào (câu hỏi so sánh số 2) |
