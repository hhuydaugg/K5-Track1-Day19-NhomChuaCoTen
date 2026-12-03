# Prototype Feedback Note · Nguyễn Hoàng Huy — 2A202603410

* **Người điều phối:** Nguyễn Hoàng Huy (2A202603410)
* **Tester / Bối cảnh:** P01, ngành Công nghệ thông tin
* **Thứ tự thử:** A → B → C
* **Thời điểm test:** 9:45 ngày 3/12, phòng H201

Ghi đúng điều tester đã làm, đã bấm, đã nói (nguyên văn) hoặc đã ngập ngừng. Diễn giải để ở mục 4 tầng bên dưới.

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First) |
| :---- | :---- |
| First Action: tester bấm vào đâu, nhìn vào đâu đầu tiên? | Mở phương án A trước, nhìn vào mục kiểm tra tên repo đầu tiên. |
| Hesitation: chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Ở phương án C, tester hiểu rằng AI tự tạo file và điền luôn nội dung giúp người dùng. Thực tế C chỉ tạo file, nội dung để người dùng tự điền. |
| Evidence Checking: tester có kiểm tra nguồn trích dẫn / cảnh báo không? | Giống nhau ở cả A, B và C:<br>• Tự phát hiện thiếu `prototype-link.md` khi nhìn cây file.<br>• Với phiếu sai tên `feedback-2A202601567.md`: có mở căn cứ nhưng vẫn giữ kết quả Đạt như AI. |
| Control & Recovery: tester dùng nút nào để khắc phục khi kết quả chưa ưng ý? | Bấm “Làm lại từ đầu”. |
| Selected Option | Option C |
| Trade-offs: tester sẵn sàng hy sinh điều gì để chọn phương án này? | Muốn AI làm hết: kiểm tên, kiểm định dạng file, kiểm đủ file theo yêu cầu bên chấm và kiểm nội dung file đã hợp lý chưa. Tester không nêu điều gì phải hy sinh; được hỏi còn lấn cấn gì thì trả lời “Không lấn cấn lắm”. |
| Counter-evidence: phát hiện nào đi ngược kỳ vọng ban đầu của nhóm? | Tester khá hài lòng với cả ba phương án, thích nhất C và muốn C có thêm tính năng để dùng trong môi trường thật. |

## 4 tầng tư duy

> Tầng 1 chỉ gom lại các dữ kiện đã ghi ở bảng và phụ lục. Tầng 2–4 là nháp AI viết từ các dữ kiện đó (xem [ai-support-log.md](ai-support-log.md)); Huy rà, sửa theo hiểu biết của mình rồi xoá dòng này.

1. **Observed**
   * Trả lời câu hỏi bối cảnh: tester từng gặp cả ba chuyện: tên repo sai định dạng bên chấm yêu cầu, file trong repo thiếu nội dung hoặc nội dung sai logic, và repo thiếu file bên chấm yêu cầu.
   * Mở phương án A trước, nhìn mục kiểm tra tên repo đầu tiên.
   * Ở cả ba phương án, tester tự thấy thiếu `prototype-link.md` trong cây file.
   * Ở cả ba phương án, với phiếu sai tên `feedback-2A202601567.md`, tester có mở căn cứ nhưng vẫn giữ kết quả Đạt như AI.
   * Ở C, tester hiểu là AI tự tạo file và điền luôn nội dung. Thực tế C chỉ tạo file, kèm nhãn “AI vừa tạo, bạn cần điền nội dung”.
   * Khi kết quả chưa ưng ý, tester bấm “Làm lại từ đầu”. Phiếu không ghi việc dùng Hoàn tác, Đổi kết quả hay Bỏ qua.
   * Chọn C, muốn AI làm hết từ kiểm tên, định dạng, đủ file đến nội dung file. Còn lấn cấn gì: “Không lấn cấn lắm”.
   * Chưa có ghi chép thô riêng cho từng phương án.
2. **Interpreted**
   * File thiếu thì nhìn cây file là thấy, nên tester tự phát hiện ở cả ba phương án. Với lỗi này, AI không giúp thêm được nhiều.
   * File sai tên thì tester bỏ lọt cả ba lần dù đã mở căn cứ. Căn cứ chỉ hiện tên file đang có, không đặt cạnh tên bắt buộc, nên khó thấy chỗ khác. Nhãn “Độ tin cậy: Thấp” và câu cảnh báo cũng không khiến tester nghi AI. Đây chính là loại lỗi P01 từng bị ở bài LP 1 (sai tên repo, gần như 0 điểm), nên là điểm gãy quan trọng nhất của phiên.
   * Tester kỳ vọng AI làm được nhiều hơn những gì prototype làm: muốn AI kiểm cả nội dung, và hiểu lầm rằng C tự điền nội dung. Việc AI điền nội dung hộ cũng không nên có, vì bài là của nhóm. Kỳ vọng cao cộng với việc tin AI ở đúng chỗ AI sai cho thấy rủi ro tin AI quá mức nằm ngay ở phương án tester thích nhất.
   * Tester dùng “Làm lại từ đầu” chứ không dùng các nút sửa tại chỗ. Có thể tester không thấy các nút đó, hoặc thấy không cần sửa vì đã tin AI; phiếu chưa đủ dữ kiện để biết.
3. **Decided — Next Change**
   * Với mục AI kiểm có độ tin cậy Thấp, đổi phần căn cứ thành hai dòng đặt cạnh nhau: “Yêu cầu: `prototype-feedback-2A202601567.md`” và “Repo có: `feedback-2A202601567.md`”, tô phần khác nhau. Sửa trong khung trả lời AI dùng chung, nên áp dụng cho cả A, B và C. Vòng sau kiểm lại xem tester có tự phát hiện phiếu sai tên không.
4. **Still Unproven**
   * Tester giữ Đạt vì tin AI, hay vì không biết quy tắc đặt tên `prototype-feedback-<MSHV>.md`? Phiên test chưa hỏi.
   * Tester chọn C có phần nào vì C là phương án thử sau cùng không? Cần so với P02 và P03, hai người thử theo thứ tự khác.
   * Muốn AI kiểm cả nội dung file là nhu cầu chung hay chỉ của P01? Một người chưa đủ để kết luận.
   * Tester có đọc nhãn “Độ tin cậy: Thấp” không? Phiếu chỉ ghi “có xem căn cứ”.

## Phụ lục: ghi chép thô trong phiên

* **Câu hỏi bối cảnh, tester trả lời:** Nộp link repo nhưng tên repo bị sai định dạng theo yêu cầu của bên chấm. Các file trong repo có thể thiếu nội dung hoặc nội dung không hợp lý, sai logic. Repo thiếu file mà bên chấm yêu cầu.
* **“Bạn sẽ chọn A, B hay C? Vì sao?”:** C
* **“Muốn tự làm khâu nào, giao AI khâu nào?”:** muốn AI làm tất, bao gồm việc check tên, check định dạng file, check xem đủ file bên chấm yêu cầu, check nội dung trong file đã hợp lý chưa.
* **“Điểm nào còn lấn cấn?”:** Không lấn cấn lắm

**Option A**

```
(chưa ghi)
```

**Option B**

```
(chưa ghi)
```

**Option C**

```
(chưa ghi)
```
