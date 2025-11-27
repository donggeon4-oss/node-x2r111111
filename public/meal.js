// -----------------------------
// 식단 생성 요청
// -----------------------------
document.getElementById("mealBtn").addEventListener("click", async () => {

  const goal = document.getElementById("mealGoal").value;
  const weight = document.getElementById("mealWeight").value;
  const preference = document.getElementById("mealPreference").value;
  const allergies = document.getElementById("mealAllergy").value;

  const res = await fetch("/api/meal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      goal,
      weight,
      preference,
      allergies
    })
  });

  const data = await res.json();
  document.getElementById("mealResult").textContent = data.result;
});


// -----------------------------
// 식단 저장
// -----------------------------
document.getElementById("saveMealBtn").addEventListener("click", () => {
  const result = document.getElementById("mealResult").textContent;
  if (!result.trim()) return alert("저장할 식단이 없습니다!");

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");
  saved.push({
    type: "meal",
    content: result,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("savedRoutines", JSON.stringify(saved));
  alert("식단이 저장되었습니다!");
});


// -----------------------------
// 식단 PDF 다운로드
// -----------------------------
document.getElementById("downloadMealPDF").addEventListener("click", () => {
  const text = document.getElementById("mealResult").textContent;
  if (!text.trim()) return alert("PDF로 저장할 식단이 없습니다!");

  fetch("/api/pdf-meal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text })
  })
  .then(res => res.blob())
  .then(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flowcoach_meal.pdf";
    a.click();
  });
});
