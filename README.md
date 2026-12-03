# K5 · Track 1 · Day 19 — Nhóm Chưa Có Tên

Danh sách thành viên: [TEAM.md](TEAM.md) · Phân công: [PHAN-CONG.md](PHAN-CONG.md)

Tài liệu: [Thiết kế 3 option](three-option-design-sheet.md) · [Link prototype](prototype-link.md) · [Tổng hợp 3 phiên test](group-feedback-synthesis.md) · [AI support log](ai-support-log.md)

## 1. Case của nhóm

**AI Tutor: Chấm nhanh bài nộp**, giữ nguyên từ ngày 17 ([repo Day17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen)).

> Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm “Nộp bài”, AI Tutor dùng bài làm, đề bài và rubric của giảng viên để: 1. Chấm sơ bộ theo từng tiêu chí của rubric. 2. Đánh dấu những chỗ chưa đạt ngay trong bài. 3. Gợi ý cách sửa cho từng chỗ. 4. Cho học viên chọn sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm.

## 2. Hypothesis Problem

> **Đổi hướng ngày 3/12, trước khi test:** Hypothesis ban đầu dựa trên Insight 1–2 (không biết bài đã đủ tốt chưa). Nhóm chuyển sang Insight 3 của [Insight Summary ngày 17](https://github.com/hhuydaugg/K5-Track1-Day17-NhomChuaCoTen#insight-summary): nộp sai format hoặc cấu trúc vì hướng dẫn nộp bài không nhất quán, vì đây là pain có hậu quả nặng nhất (gần như 0 điểm). Insight 1–2 để lại cho vòng sau.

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

* **Option phụ trách:** quyết định tôi cân nhắc nhiều nhất ở Option A là để người dùng giữ quyền quyết định cuối cùng trước mọi nhận định và góp ý của AI. Tôi cho rằng con người nên là chốt chặn cuối cùng, không để AI tự quyết mọi việc.
* **Human–AI Decision Table:** tôi giải thích được lý do thiết kế ở hai trụ cột Expectation và Role & Agency mà không cần mở lại tài liệu.
* **Kiểm thử:** trong phiên test với P01, tôi tuân thủ quy tắc điều phối của đề: không mớm lời, chỉ đưa bối cảnh của prototype rồi để tester tự thử.
* **Dùng AI:** tôi nhờ AI tổng hợp tài liệu các phiên test và chuốt câu văn khi điền nội dung bài lab.

### Vũ Gia Linh — 2A202603677 (Option B, test với P02)

* **Option phụ trách:** Mình đã xem xét cách AI hỗ trợ kiểm tra repository và các yêu cầu cần nộp. Mình muốn AI hỗ trợ đọc, rà soát và phát hiện những phần còn thiếu.
* **Human–AI Decision Table:** Cột B: Mình cho AI đọc file, kiểm tra tên, định dạng và các file cần nộp. Nếu thiếu thông tin thì AI phải hỏi lại. Không được tự ý sửa hoặc xóa file khi chưa có sự đồng ý, vì mình vẫn muốn kiểm soát thay đổi.
* **Kiểm thử:** Điều phối phiên với P02. Phát hiện quan trọng nhất là người dùng muốn AI tự động kiểm tra toàn bộ yêu cầu để đỡ mất thời gian, nhưng cũng dễ hiểu nhầm rằng AI có thể tự sửa nội dung file.
* **Hỗ trợ đồng đội:** Mình giúp kiểm tra chéo.

### Nguyễn Huy Tấn — 2A202603925 (Option C, test với P03)

* **Option phụ trách:** Option C, mức tự trị cao. AI tự kiểm repo mỗi lần học viên dán link hoặc push. AI chỉ tạo file thiếu khi học viên bấm Áp dụng. Mục AI không chắc thì để học viên tự quyết hoặc nhờ TA. AI không bao giờ tự nộp link. Mình dựng `prototype/c.html`: AI tự chạy khi mở trang, có nút Dừng; tạo file có Xem trước / Áp dụng / Bỏ qua / Hoàn tác; mục độ tin cậy Thấp có ba lựa chọn “Tôi thấy đạt / chưa đạt / Nhờ TA xem”. Mình viết thêm ghi chú điều phối We expect / Watch for / Do not explain. Code HTML/JS nhờ Claude Code viết theo cơ chế mình mô tả. Mình chốt cơ chế, bấm thử và chỉnh lại. Huy build lại giao diện theo Figma, giữ nguyên logic của C.
* **Human–AI Decision Table:** mình viết cột C và ghép 3 cột thành bảng ở Chặng 3. Ở C, mình chia Act / Ask / Don't Act theo hậu quả khi AI sai:
  * **Act:** AI tự kiểm và tự ghi kết quả nhóm có độ tin cậy Cao, vì sai thì học viên vẫn thấy và đổi lại được.
  * **Ask:** tạo hoặc đổi tên file trong repo phải bấm Áp dụng, vì repo là của cả nhóm, sửa nhầm có thể đè file của người khác.
  * **Don't Act:** AI không tự kết luận mục độ tin cậy Thấp và không tự nộp link, vì hai việc này ảnh hưởng thẳng tới điểm.
* **Kiểm thử:** mình điều phối phiên với P03. P03 tự chọn thứ tự B → C → A và cuối cùng chọn Option C. Phát hiện quan trọng nhất: P03 tin AI ở cả B và C. Ở B, P03 đồng ý mọi nhận định mà không xem căn cứ. Ở C, P03 chọn “Tôi thấy đạt” ở mục độ tin cậy Thấp rồi nộp luôn, nên không phát hiện file `feedback-2A202601567.md` đặt sai tên. Nhãn độ tin cậy hiện tại chưa đủ để kéo người dùng kiểm lại.
* **Hỗ trợ đồng đội:** mình viết nháp kịch bản test Chặng 5 (Context Question, Outcome Task, bảng 7 hành vi). Mình dựng trang [phiếu ghi phiên test](phieu-ghi-test.html) để cả nhóm ghi khi điều phối. Mình bấm thử chéo Option A và B ở Chặng 4. Mình phụ trách bảng tổng hợp 3 phiên ([group-feedback-synthesis.md](group-feedback-synthesis.md)).

## 5. Dữ liệu kiểm thử và bài học

* **Phiên của Huy (P01, thử A → B → C):** tự thấy thiếu `prototype-link.md` ở cả ba phương án, nhưng giữ Đạt cho phiếu sai tên dù đã mở căn cứ. Hiểu lầm C tự điền nội dung file. Chọn C, muốn AI làm hết kể cả kiểm nội dung. · [phiếu ghi](prototype-feedback-2A202603410.md)
* **Phiên của Linh (P02, thử B → C → A):** nhìn trích dẫn, cảnh báo và “khá tin tưởng”. Hiểu lầm C tự sửa nội dung file. Chọn C: “tôi sẽ chọn C vì nó tự làm tất cả việc như tên, file yêu cầu cần nộp”. · [phiếu ghi](prototype-feedback-2A202603677.md)
* **Phiên của Tấn (P03, thử B → C → A):** ở B đồng ý hết, không xem căn cứ; ở C chọn “Tôi thấy đạt” cho mục độ tin cậy Thấp; ở A không thấy nút “Hỏi AI”. Chọn C. · [phiếu ghi](prototype-feedback-2A202603925.md)
* **Bảng tổng hợp 3 phiên:** [group-feedback-synthesis.md](group-feedback-synthesis.md). Ba điểm lặp lại:
  * Cả 3 chọn C, dù C ở vị trí thử khác nhau.
  * Nhận định cố ý sai của AI (phiếu đặt sai tên, độ tin cậy Thấp) lọt qua ở P01 và P03.
  * Hai người tưởng C sửa nội dung file; không ai dùng nút sửa tại chỗ.
* **Kết luận:** với Hypothesis Problem này, nhóm đã thử ba hướng giải quyết đối lập. Người dùng thực tế đều chọn giao việc kiểm repo cho AI (C), và gặp trở ngại ở chỗ nhận định sai của AI có nhãn độ tin cậy Thấp nhưng không ai kiểm lại. Vì vậy ở vòng sau nhóm sẽ làm Next Change bên dưới.
* **Next Change:** ở mục AI có độ tin cậy Thấp, hiện ngay trong thẻ tên file yêu cầu đặt cạnh tên file đang có trong repo, tô phần khác nhau, và người dùng phải xác nhận đã đối chiếu rồi mới chọn được Đạt. Áp dụng cho cả A, B, C qua khung trả lời AI dùng chung.
* **Still Unproven:**
  * Cách hiện mới có giúp người dùng tự phát hiện file sai tên không.
  * Người dùng có còn chọn C khi dùng repo thật và phải cấp quyền ghi cho AI không.
  * Nhu cầu để AI kiểm cả nội dung file có phổ biến không.
  * Ba phiên ngắn với học viên cùng khoá chưa đủ để nói giải pháp đã được chứng minh.

## 6. AI Support Log

* **Công cụ:** cả 3 thành viên dùng Claude Code. Huy dùng thêm Figma qua Claude Code để thiết kế giao diện.
* **AI hỗ trợ:**
  * Đọc đề và chia việc.
  * Dựng khung repo và code prototype A/B/C, thiết kế lại giao diện trên Figma.
  * Nháp design sheet và kịch bản test.
  * Chép và chuốt phiếu ghi, nháp 4 tầng tư duy, tổng hợp 3 phiên.
* **Chỗ AI sai hoặc hời hợt mà nhóm đã sửa:**
  * Lỗi giao diện chỉ thấy khi chụp màn hình hoặc bấm thử: nhãn chip bị đổi thành chữ “Nhãn”, nhãn độ tin cậy trùng màu nền, câu trả lời AI nằm khuất dưới cột phải. Đã sửa cả ba.
  * Nhãn “Đạt / Chưa đạt” còn sót từ lúc chấm bài theo rubric. AI đề xuất đổi, nhóm quyết định giữ.
  * Phiếu ghi gốc trộn nhận xét vào phần ghi sự thật; khi chuốt câu đã tách nhận xét sang tầng diễn giải.
* **Nguyên tắc:** phiếu ghi hành vi do người điều phối tự ghi; AI không bịa câu nói hay hành vi của tester.

Chi tiết: [ai-support-log.md](ai-support-log.md)
