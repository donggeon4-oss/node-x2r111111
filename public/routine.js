// -----------------------------
// 운동 루틴 생성 요청
// -----------------------------
document.getElementById("generateBtn").addEventListener("click", async () => {

  const coach = document.querySelector('input[name="coach"]:checked');
  if (!coach) return alert("운동 코치를 선택해주세요!");

  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;
  const weeks = document.getElementById("weeks").value;

  // 체크박스된 장비 목록
  const equipment = Array.from(
    document.querySelectorAll(".check-group input:checked")
  ).map(e => e.value).join(", ");

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      coach: coach.value,
      goal,
      level,
      weeks,
      equipment
    })
  });

  const data = await res.json();
  document.getElementById("result").textContent = data.result;
});


// -----------------------------
// 운동 루틴 저장
// -----------------------------
document.getElementById("saveRoutineBtn").addEventListener("click", () => {
  const result = document.getElementById("result").textContent;
  if (!result.trim()) return alert("저장할 루틴이 없습니다!");

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");
  saved.push({
    type: "routine",
    content: result,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("savedRoutines", JSON.stringify(saved));
  alert("운동 루틴이 저장되었습니다!");
});


// -----------------------------
// 운동 루틴 PDF 다운로드
// -----------------------------
document.getElementById("downloadRoutinePDF").addEventListener("click", () => {
  const text = document.getElementById("result").textContent;
  if (!text.trim()) return alert("PDF로 저장할 루틴이 없습니다!");

  fetch("/api/pdf-routine", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text })
  })
  .then(res => res.blob())
  .then(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flowcoach_routine.pdf";
    a.click();
  });
});
