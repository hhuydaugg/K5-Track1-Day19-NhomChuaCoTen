// Dùng chung cho index và a/b/c: bối cảnh và các khối giao diện giống hệt nhau ở cả 3 option (quy tắc 70/30). Owner: Huy.
// Thiết kế: Figma "AI Tutor · Day19 prototype A/B/C". Mỗi dòng trong cây file có data-path; dòng nào là căn cứ AI trích
// thì có data-crit để tô đúng màu nhóm yêu cầu (markEvidence). File AI thấy thiếu là dòng ẩn, chỉ hiện khi được trích.
const RUBRIC = Object.fromEntries(FIXTURE.rubric.map(c => [c.id, c]));
const AI_BY = Object.fromEntries(FIXTURE.ai.map(a => [a.criterion, a]));
const CRIT_OF_PATH = Object.fromEntries(FIXTURE.ai.flatMap(a => a.evidence.map(p => [p, a.criterion])));
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ICON_FILE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 1.5h5.5l3.5 3.5v9.5h-9z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M9 1.5V5h3.5" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const ICON_DIR = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1.5 3h4.5l1.5 1.7h7v8.8h-13z" fill="#DCE1EE" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const fileRow = (path, { dir = false, note = "", ghost = false } = {}) =>
  `<div class="file${ghost ? " ghost" : ""}" data-path="${esc(path)}" data-crit="${CRIT_OF_PATH[path] || ""}">${dir ? ICON_DIR : ICON_FILE}<span class="path">${esc(path)}</span>${note ? `<span class="note">${note}</span>` : ""}</div>`;

function renderContext(el) {
  const f = FIXTURE, r = f.repo;
  const present = new Set(f.tree.map(t => t.path));
  const missing = [...new Set(f.ai.flatMap(a => a.evidence))].filter(p => !present.has(p));
  el.innerHTML = `
    <div class="ctx-group">
      <div class="row"><span class="chip chip-outline">${f.course}</span><span class="chip chip-ink">Hạn nộp ${f.assignment.deadline}</span></div>
      <h1>${f.assignment.title}</h1>
      <p class="prompt">${f.assignment.prompt}</p>
    </div>
    <div class="ctx-group">
      <h2 class="h3">Link repo của nhóm</h2>
      <div class="repo-field"><span>https://github.com/</span>${r.owner}/${r.name}</div>
      <p class="small muted">Push gần nhất lúc ${r.lastPush}. Nhóm ${r.team.length} thành viên: ${r.team.join(", ")}.</p>
    </div>
    <div class="ctx-group">
      <h2 class="h3">Yêu cầu nộp bài</h2>
      <ul class="rubric">${f.rubric.map(c => `
        <li class="sticker" data-crit="${c.id}">
          <b>${c.name}</b><span class="count">${c.count}</span><span class="desc">${c.desc}</span>
          <span class="items">${c.items.map(i => `<span>${esc(i)}</span>`).join("")}</span>
        </li>`).join("")}
      </ul>
    </div>
    <div class="ctx-group">
      <h2 class="h3">Repo của bạn</h2>
      <div class="tree">
        <div class="tree-head"><b>${r.name}</b><span class="chip chip-outline">${r.branch}</span></div>
        ${f.tree.map(t => fileRow(t.path, t)).join("")}
        ${missing.map(p => fileRow(p, { ghost: true, note: "không có trong repo" })).join("")}
      </div>
    </div>`;
}

const chip = (kind, label) => `<span class="chip chip-${kind}">${label}</span>`;
const verdictChip = v => v === "Đạt" ? chip("ok", "✓ Đạt") : chip("fail", "✗ Chưa đạt");
const confChip = c => c === "Thấp" ? chip("warn", "? Độ tin cậy: Thấp") : chip("conf", "Độ tin cậy: Cao");
const panelHead = (title, desc) => `<div class="panel-head"><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>`;
const critHead = id => `<div class="crit-head" data-crit="${id}"><span class="swatch"></span><h3>${RUBRIC[id].name}</h3><span class="pts-note">${RUBRIC[id].count}</span></div>`;

// Khung trả lời AI dùng chung: nhận định, độ tin cậy, lý do, căn cứ trong repo (màu nhóm), gợi ý sửa.
function aiAnswer(a, { quote = true, warn = a.confidence === "Thấp", suggestion = false, extra = "" } = {}) {
  return `<div class="ai-box">
    <div class="row"><span class="ai-label">AI nhận định</span>${verdictChip(a.verdict)}${confChip(a.confidence)}</div>
    ${warn ? `<p><b>AI không chắc ở mục này.</b> Bạn nên tự kiểm tra tên file được trích trước khi quyết định.</p>` : ""}
    <p>${a.reason}</p>
    ${quote ? `<p class="ai-label">Căn cứ trong repo</p><blockquote data-crit="${a.criterion}">${esc(a.quote)}</blockquote>` : ""}
    ${suggestion && a.suggestion ? `<p class="ai-label">Gợi ý sửa</p><p>${a.suggestion}</p>` : ""}
    ${extra}
  </div>`;
}

// Tô các dòng có đường dẫn trong paths; scrollTo: đường dẫn cần cuộn tới.
function markEvidence(paths, scrollTo) {
  document.querySelectorAll(".tree .file").forEach(r => r.classList.toggle("mark", paths.includes(r.dataset.path)));
  if (scrollTo) {
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(`.tree [data-path="${scrollTo}"]`).scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
  }
}

// Phương án C: AI tạo file còn thiếu khi học viên bấm Áp dụng; Hoàn tác đưa về trạng thái "không có trong repo".
function setFileCreated(path, on) {
  const row = document.querySelector(`.tree [data-path="${path}"]`);
  row.classList.toggle("ghost", !on);
  row.classList.toggle("added", on);
  row.querySelector(".note").textContent = on ? "AI vừa tạo, bạn cần điền nội dung" : "không có trong repo";
}
