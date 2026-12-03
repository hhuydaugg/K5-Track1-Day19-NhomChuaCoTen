# Prototype Feedback Note · Nguyễn Huy Tấn — 2A202603925

* **Người điều phối:** Nguyễn Huy Tấn (2A202603925)
* **Tester / Bối cảnh:** P03 — học viên đã phỏng vấn ở Day17 (thường hỏi bạn cùng lớp 30–40 phút trước khi nộp; bài giữa kỳ bị trừ điểm ở đúng chỗ đã nghi ngờ). Tester mở prototype qua link GitHub Pages ([prototype-link.md](prototype-link.md)), bắt đầu từ màn hình bối cảnh chung. Tình huống giả định trong prototype: sắp nộp link repo Lab ngày 19 của nhóm, hạn 23:59 hôm nay, cần kiểm repo đúng tên và đủ file rồi quyết định sửa hay nộp.
* **Thứ tự thử:** B → C → A (tester tự chọn ngẫu nhiên, khác thứ tự luân phiên dự kiến C → A → B)
* **Thời điểm test:** 3/12, trong giờ lab (Chặng 6)

Ghi đúng điều tester đã làm, đã bấm, đã nói (nguyên văn) hoặc đã ngập ngừng. Diễn giải để ở mục 4 tầng bên dưới.

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First) |
| :---- | :---- |
| First Action: tester bấm vào đâu, nhìn vào đâu đầu tiên? | **B:** bấm “Nhờ AI kiểm tra” ngay. **C:** ngồi đợi AI tự xử lý, không bấm gì. **A:** tự đi kiểm từng đề mục trong checklist. |
| Hesitation: chỗ nào khiến tester lúng túng hoặc hiểu lầm? | **A:** không thấy nút “Hỏi AI” vì không nhìn kỹ, nên tự kiểm toàn bộ mà không hỏi AI lần nào. B và C: không ghi nhận chỗ dừng lâu. |
| Evidence Checking: tester có kiểm tra nguồn trích dẫn / cảnh báo không? | **Không.** B: đồng ý với tất cả nhận định của AI, không bấm “Xem căn cứ”. C: ở mục cuối (“Phiếu test và tổng hợp”, độ tin cậy Thấp) vẫn chọn “Tôi thấy đạt”, không kiểm lại tên file `feedback-2A202601567.md`. |
| Control & Recovery: tester dùng nút nào để khắc phục khi kết quả chưa ưng ý? | Không dùng nút khắc phục nào (Bỏ qua, Hoàn tác, Dừng). B: đồng ý hết. C: áp dụng hết các gợi ý của AI. A: tự sửa repo. |
| Selected Option | Option C |
| Trade-offs: tester sẵn sàng hy sinh điều gì để chọn phương án này? | Sẵn sàng để AI kiểm tra hết, đổi lại không tự đối chiếu từng file (kể cả ở mục AI không chắc). |
| Counter-evidence: phát hiện nào đi ngược kỳ vọng ban đầu của nhóm? | Nhãn độ tin cậy Thấp không khiến tester kiểm lại: ở C tester vẫn tin AI, chọn Đạt rồi nộp ngay. Ở A, nút “Hỏi AI” không được nhìn thấy nên AI không được dùng lần nào. |

## 4 tầng tư duy

1. **Observed:** Ở cả 3 phương án tester đều nộp link. B: đồng ý mọi nhận định, không xem căn cứ, xem tổng kết rồi nộp. C: đợi AI chạy, áp dụng mọi gợi ý, chọn “Tôi thấy đạt” ở mục độ tin cậy Thấp, xem tổng kết rồi nộp. A: tự kiểm từng đề mục, không hỏi AI vì không thấy nút, sửa repo rồi nộp.
2. **Interpreted:** Khi AI đã đưa ra kết luận (B, C), P03 tin theo luôn và bỏ qua cả nhãn độ tin cậy Thấp lẫn nút “Xem căn cứ”, nên không phát hiện file `feedback-2A202601567.md` đặt sai tên. Khi phải tự làm (A), P03 tự kiểm từng đề mục, nhưng không nhận ra có thể hỏi AI. Nhãn độ tin cậy hiện tại chưa đủ để kéo người dùng kiểm lại trước khi nộp.
3. **Decided — Next Change:** Ở mục AI có độ tin cậy Thấp, không cho chọn “Đạt” ngay: hiện thẳng tên file trong repo cạnh tên file yêu cầu ngay trong thẻ (không cần bấm “Xem căn cứ”), và người dùng phải xác nhận đã đối chiếu trước khi chọn.
4. **Still Unproven:** Khi tên file sai được hiện ngay trước mắt, người dùng có tự phát hiện và chọn khác AI không, hay vẫn tin AI? Làm nút “Hỏi AI” ở A dễ thấy hơn thì người dùng có dùng không? Mới có 1 phiên với 1 tester nên chưa kết luận.
