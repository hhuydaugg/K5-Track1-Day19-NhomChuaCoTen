# Phân công Lab ngày 19 · Nhóm Chưa Có Tên

* **Nguồn:** Google Doc "Lab ngày 19" (đủ 9 tab: Đề bài, Dữ liệu đầu vào, Chặng 1–6, Hướng dẫn nộp bài) và repo Day17.
* **Case giữ nguyên từ ngày 17:** AI Tutor: Chấm nhanh bài nộp. Không đổi case.
* **Repo nộp:** `K5-Track1-Day19-NhomChuaCoTen` (repo chung của nhóm, đặt tên giống repo Day17).
* **Hạn nộp:** 23:59 ngày 3/12. Cả 3 người đều dán link repo vào Lab Submission.

## 1. Vai chính

| | Huy (TV1 · 2A202603410) | Linh (TV2 · 2A202603677) | Tấn (TV3 · 2A202603925) |
| :---- | :---- | :---- | :---- |
| Option tự dựng (Chặng 4) | **A** | **B** | **C** |
| Tester ở Chặng 6 (người đã phỏng vấn ngày 17) | **P01** | **P02** | **P03** |
| Chặng dẫn (canh giờ, cầm bút ghi) | Chặng 1 | Chặng 2 | Chặng 3, Chặng 5 |
| File chung phụ trách | repo, `TEAM.md`, `README.md`, `ai-support-log.md`, `prototype/index.html`, `prototype/shared.css`, `prototype/shared.js` | `three-option-design-sheet.md`, `prototype/fixture.js`, `prototype-link.md` | phần Decision Table và Kịch bản test trong design sheet, `group-feedback-synthesis.md` |
| File riêng | `prototype/a.html`, `prototype-feedback-2A202603410.md` | `prototype/b.html`, `prototype-feedback-2A202603677.md` | `prototype/c.html`, `prototype-feedback-2A202603925.md` |

"Dẫn chặng" chỉ là người canh giờ và ghi lại. Quyết định ở Chặng 1–3 vẫn do cả nhóm cùng chốt.

## 2. Việc cần làm trước buổi lab

* **Huy:**
  * Tạo repo `K5-Track1-Day19-NhomChuaCoTen` và thêm Linh, Tấn làm collaborator.
  * Copy `TEAM.md` từ Day17 sang. Tạo các file rỗng theo cấu trúc nộp bài.
  * Bật GitHub Pages để có link prototype công khai (dùng cho Gate 4).
* **Cả 3 người:**
  * **Hẹn lại người mình đã phỏng vấn ngày 17** cho một phiên 20 phút trong giờ lab: Huy hẹn P01, Linh hẹn P02, Tấn hẹn P03. Đề bắt buộc tester phải là chính người này. Ai không hẹn được thì báo nhóm ngay.
  * Đọc lại notes và transcript của mình trong `interview/` ở repo Day17.

## 3. Timeline trong buổi (240 phút)

| Chặng | Thời lượng | Ai làm | Việc | Đầu ra |
| :---- | :---- | :---- | :---- | :---- |
| 1. Khoá giả thuyết | 15' | Cả nhóm | Huy đọc to 3 insight và kết luận ở Day17. Nhóm chọn insight làm điểm tựa và một ẩn số buổi test cần trả lời. Viết Hypothesis Problem đủ 5 thành tố. | README mục 2 |
| 2. Ba Solution Options | 20' | Cả nhóm | Mở Parking Lot Day17 (7 hướng). Chọn A/B/C trên phổ tự trị. Điền Comparison Contract (70% giữ nguyên, 30% khác nhau) và Distance Check. | design sheet |
| 3. Human–AI Design pass | 30' | Cả nhóm | Mỗi người nói phần option của mình theo 4 trụ cột. Tấn ghép thành Decision Table, cả nhóm soát Gate 3. | Decision Table trong design sheet |
| 4. Build prototype | 80' | Chia theo bảng ở mục 4 | | `prototype/` |
| 5. Kịch bản test | 15' | Tấn viết, Huy và Linh soát câu dẫn dắt | Viết Context Question, Outcome Task, checklist 7 hành vi và thứ tự luân phiên. | design sheet, mục Kịch bản test |
| 6. Test và tổng hợp | 60' + 20' | Mỗi người dẫn một phiên. Tấn ghi bảng tổng hợp. | 3 phiên 20 phút (có thể chạy song song). Sau đó cả nhóm đặt 3 phiếu cạnh nhau và chốt **một** Next Change. | 3 file feedback, `group-feedback-synthesis.md` |

## 4. Chặng 4 chi tiết (80 phút)

| Phút | Huy | Linh | Tấn |
| :---- | :---- | :---- | :---- |
| 0–10 (cả nhóm) | `index.html`: màn hình bối cảnh chung, 3 nút vào A/B/C, nút Reset. `shared.css` cho cả 3 option. | `fixture.js`: đề bài, rubric, bài nộp mẫu, và **một bộ kết quả AI dùng chung** cho cả 3 option. | Chốt cùng nhóm nhiệm vụ chung và kết quả mong đợi, sau đó bắt đầu `c.html`. |
| 10–55 | `a.html` | `b.html` | `c.html` |
| 55–65 | Thêm Edit/Undo, minh chứng và cảnh báo độ tin cậy cho A. Viết ghi chú cho người điều phối. | Như vậy cho B | Như vậy cho C |
| 65–75 (thử chéo) | Bấm thử B, C | Bấm thử A, C | Bấm thử A, B |
| 75–80 (cả nhóm) | Push code, mở thử link Pages, kiểm nút Reset, chốt thứ tự luân phiên. | | |

**Cấu trúc thư mục**:

```
prototype/
  index.html   # Huy: màn hình 1 dùng chung + Reset
  shared.css   # Huy: giao diện chung (nút, badge độ tin cậy, highlight)
  shared.js    # Huy: renderContext() vẽ đề + rubric + bài làm giống hệt nhau ở cả 4 trang
  fixture.js   # Linh: dữ liệu mẫu + kết quả AI dựng sẵn (đã có bản nháp)
  a.html       # Huy
  b.html       # Linh
  c.html       # Tấn
```

* Mỗi người chỉ sửa file của mình, nên không bị conflict khi push.
* Chỉ dùng HTML/JS thuần, không framework, không gọi API thật (Iron Rule 4).
* Kết quả AI trong `fixture.js` dùng chung cho cả 3 option. Ba option chỉ khác nhau ở cách đưa kết quả đó ra và ai được quyết định. Đây chính là quy tắc 70/30.
* Ghi chú cho người điều phối (We expect / Watch for / Do not explain) để trong comment `<!-- -->` ở đầu mỗi file html. Tester sẽ không nhìn thấy.
* `a.html` đã xong, có thể xem làm mẫu. Câu trả lời của AI ở cả 3 option nên đặt trong khung `.ai-box`, nhãn độ tin cậy dùng `.badge-neutral` (Cao) và `.badge-unsure` (Thấp), highlight đoạn trong bài bằng class `mark` (các class này đều có trong `shared.css`). Như vậy người thử chỉ so sánh cơ chế, không bị phân tâm vì giao diện khác nhau.

**Chạy thử trên máy Huy** bằng venv có sẵn `D:\VinAI\.venv` (Python 3.12). `http.server` có sẵn trong Python nên không cần cài thêm gì. Lệnh này chạy từ thư mục gốc của repo:

```powershell
D:\VinAI\.venv\Scripts\python.exe -m http.server 8000 -d prototype
```

Sau đó mở http://localhost:8000. Linh và Tấn có thể mở thẳng file html bằng trình duyệt. Link đưa tester dùng là link GitHub Pages.

## 5. Nháp A/B/C để nhóm bàn ở Chặng 2 (chưa chốt)

> Nháp do AI đề xuất từ Parking Lot Day17. Nhóm chốt hoặc đổi ở Chặng 2.

**Phần giữ nguyên (70%), nháp:**

* **User:** học viên vừa làm xong một bài có tính điểm nhưng chưa chắc bài đã đạt rubric.
* **Situation:** còn khoảng 1 ngày nữa là hết hạn nộp.
* **Task:** kiểm tra bài và quyết định sửa gì trước khi nộp.
* **Outcome:** biết bài còn chưa đạt tiêu chí nào và sửa kịp trước hạn.
* **Fixture:** 1 đề bài, rubric 3–4 tiêu chí, 1 bài nộp mẫu có 2 lỗi cố ý:
  * một lỗi nội dung, kiểu "ví dụ chưa gắn với lý thuyết" như P03 gặp;
  * một lỗi thiếu phần hoặc sai format như P01 gặp.
* **Kết quả AI dựng sẵn:** cố ý để **một** nhận định sai hoặc có độ tin cậy thấp, để xem tester có phát hiện và sửa được không.

| | A: Tự kiểm, AI trợ giúp tại chỗ | B: AI chấm nháp, người duyệt | C: AI chủ động nhắc, chuyển TA khi không chắc |
| :---- | :---- | :---- | :---- |
| Cơ chế | Checklist theo rubric, kèm bài mẫu đạt và chưa đạt (Parking Lot #1, #2). | AI chấm sơ bộ từng tiêu chí, đánh dấu chỗ chưa đạt và gợi ý sửa (case gốc, #5). | AI tự chạy khi bài được lưu nháp và báo "sẵn sàng" hoặc "cần sửa X chỗ". Tiêu chí nào AI không chắc thì chuyển TA (#4, #6). |
| Người làm | Tự đối chiếu và tự tick từng tiêu chí. | Đọc từng gợi ý rồi chấp nhận, sửa hoặc bỏ qua. | Đọc thông báo, duyệt hoặc hoàn tác. |
| AI làm | Chỉ trả lời khi học viên bấm "Hỏi AI" ở một tiêu chí. | Chấm, đánh dấu, gợi ý sửa. | Tự sửa format (Act). Hỏi trước khi sửa nội dung (Ask). Không tự nộp (Don't Act). |
| Trigger | Người bấm | Người bấm | AI tự kích hoạt |
| Đánh đổi | Hiểu rubric và yên tâm, nhưng tốn thời gian (đúng nỗi lo của P02). | Nhanh và có lý do, nhưng dễ tin AI mù quáng. | Ít công nhất và phát hiện lỗi sớm (Insight 2), nhưng khó biết AI dựa vào đâu. |

## 6. Sau buổi lab (trước 23:59 ngày 3/12)

* **Mỗi người tự viết** (đề cấm dùng AI viết hộ phần đóng góp và bài học):
  * file `prototype-feedback-<MSHV>.md` của mình, tách 4 tầng: Observed / Interpreted / Decided / Still Unproven;
  * đoạn đóng góp của mình ở README mục 4;
  * các dòng của mình trong `ai-support-log.md`.
* **Huy:** ghép README đủ 6 mục, chạy pre-flight checklist, kiểm tra mọi link đã mở quyền xem công khai.
* **Linh:** viết `prototype-link.md` và README mục 3 (Three Solution Options).
* **Tấn:** viết `group-feedback-synthesis.md` (pattern, một Next Change, Still Unproven) và README mục 5.

## 7. Quy tắc khi test (rút từ đề)

* Mỗi tester thử đủ A, B và C với cùng một nhiệm vụ, theo thứ tự luân phiên:
  * Huy với P01: A → B → C
  * Linh với P02: B → C → A
  * Tấn với P03: C → A → B
* Người điều phối không cầm chuột, không giải thích icon, không lấp khoảng im lặng, không hỏi "Bạn có thích không?".
* Ghi đúng hành vi và nguyên văn lời tester. Không dùng AI bịa quote hay hành vi.
* Không kết luận "validated" sau 3 phiên test.
