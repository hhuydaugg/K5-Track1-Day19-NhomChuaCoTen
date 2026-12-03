# Group Feedback Synthesis · Nhóm Chưa Có Tên

Ba phiếu ghi: [Huy – P01](prototype-feedback-2A202603410.md) · [Linh – P02](prototype-feedback-2A202603677.md) · [Tấn – P03](prototype-feedback-2A202603925.md)

Thứ tự thử: P01 A → B → C · P02 B → C → A · P03 B → C → A (tester tự chọn, khác thứ tự dự kiến C → A → B). Các ô dưới đây chỉ lấy từ phiếu ghi; chỗ nào phiếu không ghi thì nói là không ghi.

| Nội dung đối chiếu | Feedback 1 (Huy – P01) | Feedback 2 (Linh – P02) | Feedback 3 (Tấn – P03) | Pattern lặp lại hoặc điểm đối lập |
| :---- | :---- | :---- | :---- | :---- |
| First Action | Mở A trước, nhìn mục kiểm tên repo đầu tiên. | Bấm vào A, nhìn các file trong repo trước rồi mới xem gợi ý của AI. | B: bấm “Nhờ AI kiểm tra” ngay. C: ngồi chờ AI tự chạy. A: tự kiểm từng mục trong checklist. | P01 và P02 nhìn repo trước khi xem AI. P03 để AI làm trước ở B và C, chỉ tự kiểm khi ở A. |
| Major Breakdown | Phiếu sai tên `feedback-2A202601567.md`: có mở căn cứ nhưng vẫn giữ Đạt ở cả A, B, C. Hiểu lầm C tự tạo file và điền luôn nội dung. | Hiểu lầm C tự sửa nội dung file. Có nhìn trích dẫn và cảnh báo, “khá tin tưởng”. Phiếu không ghi tester có phát hiện phiếu sai tên không. | Không xem căn cứ. Ở C chọn “Tôi thấy đạt” cho mục độ tin cậy Thấp, không kiểm tên file. Ở A không thấy nút “Hỏi AI”. | **Lặp lại:** nhận định cố ý sai của AI (phiếu sai tên, độ tin cậy Thấp) lọt qua ở P01 và P03, ở mọi phương án họ thử; P02 “khá tin tưởng”. Nhãn độ tin cậy và câu cảnh báo không khiến ai kiểm lại. **Lặp lại:** P01 và P02 tưởng C sửa hoặc điền nội dung file. |
| Control Taken | Bấm “Làm lại từ đầu”. | Bấm “Làm lại từ đầu”. | Không dùng nút khắc phục nào. B: đồng ý hết. C: áp dụng hết gợi ý. A: tự sửa repo. | Không phiếu nào ghi việc dùng Hoàn tác, Đổi kết quả, Bỏ qua hay Dừng. Hai người thoát ra làm lại từ đầu thay vì sửa tại chỗ. |
| Selected Option | Option C | Option C | Option C | Cả 3 chọn C, dù C ở vị trí khác nhau: thử cuối với P01, thử giữa với P02 và P03. |
| Key Trade-off | Muốn AI làm hết, kể cả kiểm nội dung file. “Không lấn cấn lắm”. | “tôi muốn AI làm hết cho tôi, check tên, check định dạng, check xem đủ file chưa”. Thấy C tối ưu nên không cần hy sinh gì. | Để AI kiểm hết, đổi lại không tự đối chiếu từng file, kể cả ở mục AI không chắc. | Cả 3 sẵn sàng bỏ việc tự đối chiếu để đổi lấy tự động hoá. Không ai coi việc AI có thể sai là một cái giá, trong khi ở P01 và P03 AI đã sai mà không bị phát hiện. |

## Quyết định của nhóm

* **Next Change (đúng một):** ở mọi mục AI kiểm có độ tin cậy Thấp, hiện ngay trong thẻ hai dòng đặt cạnh nhau, không cần bấm “Xem căn cứ”: tên file yêu cầu (`prototype-feedback-2A202601567.md`) và tên file đang có trong repo (`feedback-2A202601567.md`), tô phần khác nhau. Người dùng phải bấm xác nhận đã đối chiếu rồi mới chọn được Đạt. Sửa trong khung trả lời AI dùng chung nên áp dụng cho cả A, B và C; quan trọng nhất ở C vì cả 3 tester chọn C.
* **Dữ kiện từ 3 phiên test dẫn tới quyết định này:**
  * P01 đã mở căn cứ nhưng vẫn giữ Đạt cho phiếu sai tên, ở cả A, B và C.
  * P03 không bấm “Xem căn cứ” ở B; ở C chọn “Tôi thấy đạt” cho mục độ tin cậy Thấp mà không kiểm tên file.
  * P02 nhìn trích dẫn, cảnh báo và “khá tin tưởng”.
  * Cả 3 chọn C, phương án tự động nhất, nên rủi ro tin AI quá mức nằm ngay ở phương án người dùng muốn dùng.
* **Ứng viên chưa chọn cho vòng này:** ghi rõ trên C rằng AI chỉ tạo file trống, không tự điền hay sửa nội dung (P01, P02 hiểu lầm); làm nút “Hỏi AI” ở A dễ thấy hơn (P03 không thấy).
* **Still Unproven sau 3 phiên test:**
  * Hiện hai tên file đặt cạnh nhau có làm người dùng tự phát hiện phiếu sai tên không. Phải test lại ở vòng sau.
  * Cả 3 chọn C với repo giả lập trong buổi thử. Chưa biết khi dùng với repo thật, và khi phải cấp quyền ghi vào repo của nhóm, người dùng có còn chọn C không. Ba người là học viên cùng khoá, nên đây chưa phải bằng chứng là giải pháp đã được chứng minh.
  * Nhu cầu để AI kiểm cả nội dung file (P01, P02 nêu) có phổ biến không, và AI làm được tới đâu.
  * Dữ liệu còn thiếu:
    * Cả 3 phiếu chưa có ghi chép thô riêng cho từng phương án.
    * Phiếu P02 chưa ghi việc có phát hiện phiếu sai tên không, ghi First Action là bấm A trong khi thứ tự thử là B → C → A, và chưa có thời điểm test.
    * P03 thử theo thứ tự tester tự chọn.
