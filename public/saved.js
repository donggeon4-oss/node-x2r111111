const list = document.getElementById("savedList");
const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");

list.innerHTML = "";

saved.forEach(item => {
  const div = document.createElement("div");
  div.className = "saved-item";
  div.innerHTML = `
    <h3>${item.type === "routine" ? "🏋️ 운동 루틴" : "🥗 식단"}</h3>
    <p class="date">${item.date}</p>
    <pre>${item.content}</pre>
  `;
  list.appendChild(div);
});
