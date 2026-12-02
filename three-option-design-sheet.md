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

| Tiêu chí | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| Solution Mechanism | … | … | … |
| User Action | … | … | … |
| AI Action | … | … | … |
| Trigger | … | … | … |
| Primary Trade-off | … | … | … |

### Distance Check

Viết mà không nhắc tới màu sắc, bố cục hay câu chữ giao diện.

* Option A khác Option B ở chỗ: …
* Option B khác Option C ở chỗ: …
* Option A khác Option C ở chỗ: …

## 2. Human–AI Decision Table (Chặng 3 · Tấn ghép)

| Trụ cột | Option A | Option B | Option C |
| :---- | :---- | :---- | :---- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | … | … | … |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | … | … | … |
| 3. Evidence: căn cứ trích dẫn và độ bất định hiện ra sao? | … | … | … |
| 4. Control & Recovery: người dùng Edit/Undo/Stop và phục hồi khi AI sai bằng cách nào? | … | … | … |

**Feedback & Data check** (chỉ điền nếu có tính năng ghi nhớ hoặc học từ phản hồi): …

## 3. Kịch bản test (Chặng 5 · Tấn viết, Huy và Linh soát)

* **Context Question:** “Gần đây bạn có từng gặp khó khăn khi … không?”
* **Outcome Task:** “Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để …”
* **Thứ tự luân phiên:** P01: A → B → C · P02: B → C → A · P03: C → A → B
* **Lời mở đầu và 3 câu hỏi so sánh:** dùng nguyên văn trong tab Chặng 6 của doc đề bài.
* **7 hành vi cần quan sát:** First Action · Hesitation · Evidence Read / Ignored · Misunderstanding · Help Needed · Correction / Recovery · Selected Option & Trade-offs
