// ==================================
//  운동 루틴 생성
// ==================================
document.getElementById("generateBtn").addEventListener("click", async () => {
  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;
  const weeks = document.getElementById("weeks").value;
  const equipment = document.getElementById("equipment").value;

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal, level, weeks, equipment })
  });

  const data = await res.json();
  document.getElementById("result").textContent = data.result;
});

// ==================================
//  운동 루틴 저장 기능
// ==================================
document.getElementById("saveRoutineBtn").addEventListener("click", () => {
  const text = document.getElementById("result").textContent;

  if (!text.trim()) {
    alert("저장할 운동 루틴이 없습니다!");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");

  saved.push({
    type: "routine",
    content: text,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("savedRoutines", JSON.stringify(saved));

  alert("운동 루틴이 저장되었습니다!");
});

// ==================================
//  식단 생성
// ==================================
document.getElementById("mealBtn").addEventListener("click", async () => {
  const goal = document.getElementById("mealGoal").value;
  const weight = document.getElementById("mealWeight").value;
  const preference = document.getElementById("mealPreference").value;
  const allergies = document.getElementById("mealAllergy").value;

  const res = await fetch("/api/meal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal, weight, preference, allergies })
  });

  const data = await res.json();
  document.getElementById("mealResult").textContent = data.result;
});

// ==================================
//  식단 저장 기능
// ==================================
document.getElementById("saveMealBtn").addEventListener("click", () => {
  const text = document.getElementById("mealResult").textContent;

  if (!text.trim()) {
    alert("저장할 식단이 없습니다!");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");

  saved.push({
    type: "meal",
    content: text,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("savedRoutines", JSON.stringify(saved));

  alert("식단이 저장되었습니다!");
});
