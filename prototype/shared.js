// Dùng chung cho index và a/b/c: phần bối cảnh hiển thị giống hệt nhau ở cả 3 option (quy tắc 70/30). Owner: Huy.
// Mỗi đoạn bài làm có id p1, p2, p3 để option nào cũng highlight được (thêm class "mark").
function renderContext(el) {
  const f = FIXTURE;
  el.innerHTML = `
    <div class="meta"><span>${f.course}</span><span class="deadline">Hạn nộp ${f.assignment.deadline}</span></div>
    <h2>${f.assignment.title}</h2>
    <p class="prompt">${f.assignment.prompt}</p>
    <h3>Rubric</h3>
    <ul class="rubric">${f.rubric.map(c =>
      `<li><span class="pts">${c.points}đ</span><span><b>${c.name}</b><br>${c.desc}</span></li>`).join("")}</ul>
    <h3>Bài làm của bạn</h3>
    <div class="paper">${f.submission.map(p => `<p id="${p.id}">${p.text}</p>`).join("")}</div>`;
}
