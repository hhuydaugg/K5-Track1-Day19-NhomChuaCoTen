// Dùng chung cho index và a/b/c: bối cảnh và các khối giao diện giống hệt nhau ở cả 3 option (quy tắc 70/30). Owner: Huy.
// Mỗi đoạn bài làm có id p1, p2, p3 và data-crit theo tiêu chí AI trích, để tô đúng màu dạ quang (markEvidence).
const RUBRIC = Object.fromEntries(FIXTURE.rubric.map(c => [c.id, c]));
const AI_BY = Object.fromEntries(FIXTURE.ai.map(a => [a.criterion, a]));
const CRIT_OF_P = Object.fromEntries(FIXTURE.ai.map(a => [a.evidence, a.criterion]));

function renderContext(el) {
  const f = FIXTURE;
  el.innerHTML = `
    <div class="ctx-group">
      <div class="row"><span class="chip chip-outline">${f.course}</span><span class="chip chip-ink">Hạn nộp ${f.assignment.deadline}</span></div>
      <h1>${f.assignment.title}</h1>
      <p class="prompt">${f.assignment.prompt}</p>
    </div>
    <div class="ctx-group">
      <h2 class="h3">Rubric</h2>
      <ul class="rubric">${f.rubric.map(c => `
        <li class="sticker" data-crit="${c.id}"><span><b class="pts">${c.points}đ</b><b>${c.name}</b></span><span class="desc">${c.desc}</span></li>`).join("")}
      </ul>
    </div>
    <div class="ctx-group">
      <h2 class="h3">Bài làm của bạn</h2>
      <div class="sheet">${f.submission.map((p, i) => `
        <div class="para" data-crit="${CRIT_OF_P[p.id] || ""}"><span class="num" aria-hidden="true">${i + 1}</span><p id="${p.id}">${p.text}</p></div>`).join("")}
      </div>
    </div>`;
}

const chip = (kind, label) => `<span class="chip chip-${kind}">${label}</span>`;
const verdictChip = v => v === "Đạt" ? chip("ok", "✓ Đạt") : chip("fail", "✗ Chưa đạt");
const confChip = c => c === "Thấp" ? chip("warn", "? Độ tin cậy: Thấp") : chip("conf", "Độ tin cậy: Cao");
const panelHead = (title, desc) => `<div class="panel-head"><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>`;
const critHead = id => `<div class="crit-head" data-crit="${id}"><span class="swatch"></span><h3>${RUBRIC[id].name}</h3><span class="pts-note">${RUBRIC[id].points} điểm</span></div>`;

// Khung trả lời AI dùng chung: nhận định, độ tin cậy, lý do, câu trích (màu tiêu chí), gợi ý sửa.
function aiAnswer(a, { quote = true, warn = a.confidence === "Thấp", suggestion = false, extra = "" } = {}) {
  return `<div class="ai-box">
    <div class="row"><span class="ai-label">AI nhận định</span>${verdictChip(a.verdict)}${confChip(a.confidence)}</div>
    ${warn ? `<p><b>AI không chắc ở tiêu chí này.</b> Bạn nên tự đọc lại đoạn được trích trước khi quyết định.</p>` : ""}
    <p>${a.reason}</p>
    ${quote ? `<p class="ai-label">Căn cứ trong bài của bạn</p><blockquote data-crit="${a.criterion}">“${a.quote}”</blockquote>` : ""}
    ${suggestion && a.suggestion ? `<p class="ai-label">Gợi ý sửa</p><p>${a.suggestion}</p>` : ""}
    ${extra}
  </div>`;
}

// Tô các đoạn ids trong bài; scrollTo: id đoạn cần cuộn tới.
function markEvidence(ids, scrollTo) {
  document.querySelectorAll(".sheet p").forEach(p => p.classList.toggle("mark", ids.includes(p.id)));
  if (scrollTo) {
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(scrollTo).scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
  }
}
