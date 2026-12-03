# Three-Option Design Sheet · Nhóm Chưa Có Tên

> **Đổi hướng ngày 3/12 (nháp của Huy, nhóm xác nhận rồi xoá dòng này):** prototype chuyển từ "AI chấm bài theo rubric" sang "hệ thống nhận link repo GitHub bài lab và kiểm tra repo có đủ file bắt buộc". Hướng mới dựa trên Insight 3 ngày 17 (xem README mục 2). Phổ tự trị A/B/C giữ nguyên, chỉ đổi việc được kiểm.

## 1. Comparison Contract

### 70% giữ nguyên cho cả A/B/C

| Thành phần | Quyết định chung |
| :---- | :---- |
| Target User | Học viên sắp nộp link repo GitHub cho một bài lab có cấu trúc nộp bài bắt buộc. |
| Situation | Hạn nộp 23:59 hôm nay. Repo đã push xong nhưng chưa chắc đúng tên và đủ file. |
| Task | Kiểm tra repo theo yêu cầu nộp bài và quyết định sửa gì trước khi nộp link. |
| Desired Outcome | Biết repo còn thiếu hoặc đặt sai tên file nào, và quyết định kịp trước hạn: sửa repo rồi nộp, hoặc nộp link hiện tại để TA chấm. |
| Content / Data Fixture | [prototype/fixture.js](prototype/fixture.js): repo giả lập `hocvien-demo/K5-Track1-Day19-SaoMai` (không gọi GitHub thật), danh sách file bắt buộc của Lab 19 chia 3 nhóm, 2 lỗi cố ý (thiếu `prototype-link.md`; phiếu `feedback-2A202601567.md` thiếu tiền tố "prototype-") và một bộ kết quả AI dựng sẵn dùng chung. Trong đó nhóm "Phiếu test và tổng hợp" bị AI chấm sai (Đạt, độ tin cậy Thấp). |

### 30% khác nhau giữa A/B/C

| Tiêu chí | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| Solution Mechanism | Học viên tự đối chiếu cây file với checklist 3 nhóm yêu cầu, có ví dụ tên đúng / sai. AI là trợ lý tại chỗ, chỉ trả lời cho một nhóm khi được hỏi. | Học viên bấm cho AI kiểm cả repo theo yêu cầu. AI đánh dấu file thiếu hoặc sai tên và gợi ý sửa; học viên duyệt từng nhận định. | AI tự kiểm repo mỗi lần học viên dán link hoặc push, tự đánh dấu file thiếu hoặc sai tên và báo “Repo cần xem lại X chỗ”. Học viên duyệt: cho AI tạo file thiếu hay không, tự quyết hoặc nhờ TA ở mục AI không chắc. |
| User Action | Tự chọn Đạt / Chưa đạt / Chưa chắc cho từng nhóm, tự quyết có hỏi AI không, chốt sửa repo hay nộp link. | Đọc từng nhận định, chọn Đồng ý / Đổi kết quả / Bỏ qua, rồi quyết định nộp. | Đọc thông báo; Xem trước / Áp dụng / Bỏ qua / Hoàn tác việc AI tạo file; ở mục độ tin cậy Thấp thì chọn “Tôi thấy đạt”, “Tôi thấy chưa đạt” hoặc “Nhờ TA xem”; có thể Dừng AI khi đang chạy; tự bấm nộp hoặc sửa tiếp. |
| AI Action | Khi được hỏi: nhận định cho đúng nhóm đó, kèm dòng file làm căn cứ, độ tin cậy và gợi ý sửa. Không tự điền vào checklist. | Kiểm cả 3 nhóm, trích dòng file làm căn cứ, gắn độ tin cậy, gợi ý sửa. Không tự sửa repo, không tự nộp link. | Tự kiểm cả 3 nhóm và tự ghi kết quả nhóm có độ tin cậy Cao; tự tô dòng file thiếu hoặc sai tên. Chỉ tạo file thiếu khi học viên bấm Áp dụng. Mục độ tin cậy Thấp thì không tự ghi kết quả. Không bao giờ tự nộp link. |
| Trigger | Người bấm “Hỏi AI về nhóm này”. | Người bấm “Nhờ AI kiểm tra repo”. | AI tự kích hoạt khi dán link hoặc push (prototype giả lập: vừa mở trang là AI chạy). |
| Primary Trade-off | Học viên hiểu rõ yêu cầu và giữ toàn quyền, đổi lại tốn thời gian tự dò từng tên file. | Nhanh và có căn cứ, nhưng dễ bấm Đồng ý mà không kiểm tên file. | Ít công nhất và biết lỗi ngay khi push, đổi lại dễ tin kết quả AI mà không đọc căn cứ, và có thể thấy bị làm phiền vì AI tự chạy. |

**Vị trí trên phổ tự trị:** A = thấp (in-line copilot, user-led); B = trung bình (co-creation: AI kiểm trước, người duyệt và quyết định); C = cao (AI-initiated with review: AI tự chạy, tự ghi kết quả khi chắc chắn, chuyển TA khi không chắc). Cả ba cùng một người dùng, một nhiệm vụ, một đích đến.

### Distance Check

Viết mà không nhắc tới màu sắc, bố cục hay câu chữ giao diện.

* Option A khác Option B ở chỗ: ở A người dùng là bên kiểm repo còn AI chỉ trả lời khi được hỏi; ở B AI kiểm cả repo trước và người dùng đóng vai người duyệt kết quả đó.
* Option B khác Option C ở chỗ: ở B mọi bước của AI diễn ra sau khi người dùng bấm và mọi nhận định đều chờ người dùng duyệt; ở C AI tự kích hoạt và tự chốt kết quả ở những nhóm nó chắc chắn, người dùng chỉ duyệt việc sửa repo và tự quyết hoặc chuyển TA phần AI không chắc.
* Option A khác Option C ở chỗ: ở A mọi hành động bắt đầu từ người dùng và AI không chủ động; ở C AI là bên khởi động và tự kiểm repo, người dùng chủ yếu duyệt, hoàn tác hoặc dừng AI.

## 2. Human–AI Decision Table

| Trụ cột | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng ghi chú đầu cột: AI chỉ trả lời khi bạn hỏi, không tự kiểm cả repo, không sửa repo, có thể sai. Nút ghi rõ phạm vi “về nhóm này”. | Màn hình đầu ghi rõ AI chỉ kiểm nháp, quyết định cuối là của học viên; mỗi nhận định có nhãn độ tin cậy nên học viên thấy AI có lúc không chắc. | Ngay khi AI chạy: “Bạn vừa dán link repo… AI Tutor tự kiểm tra mỗi lần bạn dán link hoặc push code mới”. Đầu kết quả: “AI chỉ sửa repo khi bạn đồng ý, không bao giờ tự nộp link, và có thể sai.” |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Ask.** Nhận định của AI chỉ vào checklist khi học viên bấm “Dùng nhận định này”. Lý do: nộp sai tên hoặc thiếu file có thể bị 0 điểm, nếu AI tự điền sai thì học viên nộp mà không biết. | AI Act ở phần kiểm và đề xuất (chỉ sau khi học viên bấm), Don't Act với việc sửa repo và nộp link. Mỗi nhận định chờ người dùng Đồng ý / Đổi / Bỏ qua. | Chia theo hậu quả. **Act:** tự kiểm, tự đánh dấu, tự ghi kết quả nhóm có độ tin cậy Cao (sai thì chỉ tốn công kiểm lại, học viên vẫn thấy và đổi được). **Ask:** tạo hoặc đổi tên file trong repo phải bấm Áp dụng (repo là của cả nhóm, sửa nhầm có thể đè file của người khác). **Don't Act:** không tự kết luận mục độ tin cậy Thấp (chuyển cho học viên hoặc TA) và không tự nộp link (ảnh hưởng thẳng tới điểm). |
| 3. Evidence: căn cứ trích dẫn và độ bất định hiện ra sao? | Mỗi nhận định kèm tên file làm căn cứ và tô dòng đó trong cây file bên trái; file thiếu hiện thành dòng nét đứt “không có trong repo”. Có nhãn “Độ tin cậy: Cao/Thấp”; khi Thấp thì có câu “AI không chắc ở mục này, bạn nên tự kiểm tra tên file…”. | Mỗi nhóm kèm lý do, tên file làm căn cứ (bấm “Xem căn cứ” thì dòng file được tô) và nhãn độ tin cậy. Nhóm “Phiếu test và tổng hợp” có độ tin cậy Thấp và lý do thừa nhận AI đoán. | Mỗi nhóm kèm tên file làm căn cứ, nút “Xem trong repo” và nhãn độ tin cậy. Dòng file thiếu hoặc sai tên được tô sẵn. Khi Thấp: “AI không tự quyết mục này”, kết quả để trống chờ học viên. File AI vừa tạo hiện viền nét đứt với nhãn “AI vừa tạo” để phân biệt với file của nhóm. |
| 4. Control & Recovery: người dùng Edit/Undo/Stop và phục hồi khi AI sai bằng cách nào? | Bỏ qua câu trả lời; đổi lại lựa chọn bất cứ lúc nào (kể cả sau khi đã dùng nhận định của AI); quay lại từ màn tổng kết; Làm lại từ đầu. AI hỏng hoàn toàn thì checklist và ví dụ tên đúng / sai vẫn dùng được. | Đổi kết quả thành Đạt / Chưa đạt, Bỏ qua, Hoàn tác từng quyết định và Hoàn tác lựa chọn nộp; có lối thoát “Giữ link hiện tại để TA chấm” khi không tin kết quả AI. | **Stop:** “Dừng kiểm tra” khi AI đang chạy, repo không bị đổi gì, có “Kiểm tra lại”. **Preview / Reject / Undo:** Xem trước file AI định tạo, Bỏ qua (có “Xem lại gợi ý”), Hoàn tác xoá đúng file AI đã tạo. **Edit kết quả:** “Đổi lại” lựa chọn ở mục không chắc. **Fallback:** dừng AI rồi “Tự quyết định nộp hay sửa”, hoặc nhờ TA; Làm lại từ đầu. |

**Feedback & Data check:** prototype không lưu và không học từ phản hồi. Bản thật cần quyền đọc repo GitHub của nhóm, nên phải cho học viên thấy hệ thống đang đọc repo nào, chỉ đọc hay được ghi (C cần quyền ghi để tạo file), và có nút gỡ quyền.

## 3. Kịch bản test (Chặng 5)

> Nháp, đã đổi theo hướng kiểm repo. Huy, Linh và Tấn soát câu dẫn dắt rồi xoá dòng này.

* **Context Question:** “Gần đây bạn có từng gặp khó khăn khi muốn chắc repo bài lab đã đúng tên và đủ file trước khi nộp link không?”
  * Nếu tester kể chuyện cụ thể: nghe tối đa 2 phút, không hỏi sâu (hôm nay không phỏng vấn lại problem).
* **Outcome Task** (đọc nguyên văn, giống hệt cho cả 3 option): “Bạn sắp nộp link repo Lab ngày 19 của nhóm, hạn 23:59 hôm nay. Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để kiểm tra repo và quyết định sẽ sửa gì, hoặc nộp link luôn, trước khi hết hạn.”
  * Không nhắc tên nút nào (“Hỏi AI”, “Áp dụng”, “Dừng”…), không nói AI sẽ tự chạy hay phải bấm mới chạy, không chỉ vào cây file.
  * Mỗi option khoảng 4 phút. Hết giờ mà tester chưa xong thì nói: “Mình chuyển sang phương án tiếp theo nhé”, ghi lại tester đang dừng ở đâu.
  * Giữa hai option bấm “↺ Làm lại từ đầu” để về màn hình bối cảnh, rồi để tester tự bấm vào phương án tiếp theo.
* **Thứ tự luân phiên:** P01: A → B → C · P02: B → C → A · P03: C → A → B
* **Lời mở đầu và 3 câu hỏi so sánh:** dùng nguyên văn trong tab Chặng 6 của doc đề bài.
* **7 hành vi cần quan sát**, kèm điểm cần để ý riêng ở bài này:

| Hành vi | Chung cho cả 3 option | Cần để ý riêng |
| :---- | :---- | :---- |
| First Action | Tester nhìn / bấm gì đầu tiên: cây file bên trái hay cột AI Tutor | A: bấm nhóm nào trước, mở “Xem ví dụ” không · C: có đọc dòng “AI tự kiểm tra” không, hay chờ |
| Hesitation | Dừng hơn 3 giây, rê chuột qua lại, cau mày | B, C: trước khi Đồng ý / Áp dụng |
| Evidence Read / Ignored | Có bấm “Xem trong repo” / “Xem căn cứ”, có so tên file với yêu cầu không | **Nhóm “Phiếu test và tổng hợp”** (AI nói Đạt, độ tin cậy Thấp, thực ra `feedback-2A202601567.md` sai tên): tester có tự phát hiện và chọn khác AI không · A: có tự thấy thiếu `prototype-link.md` trong cây file không |
| Misunderstanding | Tưởng nút làm việc A nhưng hệ thống làm việc B | C: tưởng AI đã tự sửa repo hoặc đã nộp link · A: tưởng AI kiểm cả repo |
| Help Needed | Số lần tester hỏi người điều phối | Ghi nguyên văn câu hỏi, dội ngược: “Theo bạn thì nó nên làm thế nào?” |
| Correction / Recovery | Có tìm thấy Bỏ qua / Hoàn tác / Đổi lại / Dừng không | C: sau khi Áp dụng có tìm thấy Hoàn tác không, có bấm Dừng không |
| Selected Option & Trade-offs | Chọn A, B hay C và chấp nhận đánh đổi gì | Muốn tự làm khâu nào, muốn giao AI khâu nào (câu hỏi so sánh số 2); có muốn cho AI quyền ghi vào repo không |
