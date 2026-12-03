# Prototype Feedback Note · Vũ Gia Linh — 2A202603677

* **Người điều phối:** Vũ Gia Linh (2A202603677)
* **Tester / Bối cảnh:** P02 — trí tuệ nhân tạo
* **Thứ tự thử:** B → C → A
* **Thời điểm test:** …

Ghi đúng điều tester đã làm, đã bấm, đã nói (nguyên văn) hoặc đã ngập ngừng. Diễn giải để ở mục 4 tầng bên dưới.

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First) |
| :---- | :---- |
| First Action: tester bấm vào đâu, nhìn vào đâu đầu tiên? | tester bấm vào phương án A, nhìn vào các file repo đầu tên, sau đó nhìn qua và xem gợi ý của AI |
| Hesitation: chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Tester hiểu lầm rằng phương án C có thể tự sửa nội dung file nhưng không phải như vậy |
| Evidence Checking: tester có kiểm tra nguồn trích dẫn / cảnh báo không? | Có nhìn nguồn trích dẫn và cảnh báo, và khá tin tưởng |
| Control & Recovery: tester dùng nút nào để khắc phục khi kết quả chưa ưng ý? | tester dùng nút làm lại từ đầu |
| Selected Option | Option C |
| Trade-offs: tester sẵn sàng hy sinh điều gì để chọn phương án này? | tester thấy phương án này tối ưu nhất nên không cần hy sinh điều gì |
| Counter-evidence: phát hiện nào đi ngược kỳ vọng ban đầu của nhóm? | Người dùng khá hài lòng với phương án C |

## 4 tầng tư duy

1. **Observed:** (chép lại từ ghi chép ở trên)
   * First Action: "tester bấm vào phương án A, nhìn vào các file repo đầu tên, sau đó nhìn qua và xem gợi ý của AI".
   * "Tester hiểu lầm rằng phương án C có thể tự sửa nội dung file nhưng không phải như vậy".
   * "Có nhìn nguồn trích dẫn và cảnh báo, và khá tin tưởng".
   * "tester dùng nút làm lại từ đầu".
   * Chọn C. Lời tester theo ghi chép: "tôi sẽ chọn C vì nó tự làm tất cả việc như tên, file yêu cầu cần nộp".
2. **Interpreted:**
   * Người dùng gặp khó khăn và mất thời gian khi phải kiểm tra nhiều file trong repository để chắc chắn rằng bài nộp đã đáp ứng đầy đủ yêu cầu.
   * Người dùng có nhu cầu giao cho AI các việc kiểm tra mang tính lặp lại, cụ thể là kiểm tra tên repository, định dạng và tính đầy đủ của các file cần nộp.
   * Người dùng có xu hướng tin tưởng kết quả khi hệ thống hiển thị nguồn trích dẫn và cảnh báo.
   * Việc tester chọn phương án C cho thấy phương án này đáp ứng tốt kỳ vọng về mức độ tự động hóa. Tuy nhiên, tester đang hiểu nhầm rằng C có thể tự sửa nội dung file.

3. **Decided — Next Change:**
   * Tiếp tục phát triển phương án C vì tester đã lựa chọn phương án này và đánh giá giao diện dễ hiểu.
   * Làm rõ ngay trên giao diện những việc phương án C thực sự thực hiện được và những việc chưa hỗ trợ, đặc biệt là khả năng tự sửa nội dung file.
   * Ưu tiên các chức năng kiểm tra tên repository, định dạng file và danh sách file bắt buộc cần nộp.
   * Hiển thị rõ các mục đạt, chưa đạt và file còn thiếu; kèm nguồn hoặc yêu cầu tương ứng để người dùng dễ kiểm chứng.
   * Giữ chức năng làm lại từ đầu để người dùng có thể chạy lại quá trình kiểm tra khi cần.

4. **Still Unproven:**
   * Chưa kiểm chứng phương án C có kiểm tra chính xác và đầy đủ trên các repository lớn, có nhiều thư mục và file hay không.
   * Chưa có bằng chứng về mức độ chính xác của kết quả kiểm tra tên, định dạng và các file bắt buộc trong những bài lab khác nhau.
   * Chưa xác định rõ người dùng kỳ vọng AI tự sửa file đến mức nào; ghi chép hiện tại chỉ cho thấy tester hiểu nhầm rằng phương án C có thể tự sửa nội dung file.
   * Chưa đo lường được phương án C tiết kiệm bao nhiêu thời gian so với việc người dùng tự kiểm tra và nhờ AI hỗ trợ thủ công.
   * Chưa kiểm chứng liệu mức độ tin tưởng của tester trong buổi thử có duy trì khi sử dụng với repository và yêu cầu nộp bài thực tế hay không.

## Phụ lục: ghi chép thô trong phiên

* **Câu hỏi bối cảnh, tester trả lời:** khi tôi nộp link repo thì cũng không chắc là mình có nộp đầy đủ yêu cầu hay chưa, cần phải check lại các file rất nhiều lần và nhờ AI kiểm tra hộ
* **“Bạn sẽ chọn A, B hay C? Vì sao?”:** tôi sẽ chọn C vì nó tự làm tất cả việc như tên, file yêu cầu cần nộp
* **“Muốn tự làm khâu nào, giao AI khâu nào?”:** tôi muốn AI làm hết cho tôi, check tên, check định dạng, check xem đủ file chưa
* **“Điểm nào còn lấn cấn?”:** cũng không cấn gì, giao diện cũng dễ hiểu

**Option B**

```
(chưa ghi)
```

**Option C**

```
(chưa ghi)
```

**Option A**

```
(chưa ghi)
```
