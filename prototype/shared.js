// Dùng chung cho index và a/b/c: phần bối cảnh hiển thị giống hệt nhau ở cả 3 option (quy tắc 70/30). Owner: Huy.
// Mỗi đoạn bài làm có id p1, p2, p3 để option nào cũng highlight được (thêm class "mark").
function renderContext(el) {
  const f = FIXTURE;
  el.innerHTML = `
    <p class="muted">${f.course} · Hạn nộp: ${f.assignment.deadline}</p>
    <h2>${f.assignment.title}</h2>
    <p>${f.assignment.prompt}</p>
    <h3>Rubric</h3>
    <ul>${f.rubric.map(c => `<li><b>${c.name}</b> (${c.points} điểm): ${c.desc}</li>`).join("")}</ul>
    <h3>Bài làm của bạn</h3>
    <div class="paper">${f.submission.map(p => `<p id="${p.id}">${p.text}</p>`).join("")}</div>`;
}
