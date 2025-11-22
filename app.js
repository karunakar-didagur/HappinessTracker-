// Load stored data
let moodData = JSON.parse(localStorage.getItem("moods")) || [];

const range = document.getElementById("moodRange");
const note = document.getElementById("note");
const saveBtn = document.getElementById("saveMood");
const tableBody = document.querySelector("#historyTable tbody");
const insightMsg = document.getElementById("insightMsg");

saveBtn.onclick = () => {
  const entry = {
    date: new Date().toLocaleString(),
    mood: range.value,
    note: note.value
  };

  moodData.push(entry);
  localStorage.setItem("moods", JSON.stringify(moodData));
  renderHistory();
  generateInsights();
  updateChart();
};

function renderHistory() {
  tableBody.innerHTML = "";
  moodData.forEach(e => {
    tableBody.innerHTML += `<tr><td>${e.date}</td><td>${e.mood}</td><td>${e.note}</td></tr>`;
  });
}

function generateInsights() {
  if (moodData.length < 3) {
    insightMsg.innerText = "Add more entries to see insights.";
    return;
  }

  let avg = moodData.reduce((a,b)=>a+Number(b.mood),0) / moodData.length;

  if (avg > 7) insightMsg.innerText = "You're generally happy! Keep going.";
  else if (avg > 4) insightMsg.innerText = "Mood fluctuating. Maintain consistency.";
  else insightMsg.innerText = "You seem low. Try relaxing activities.";
}

// Chart.js mood chart
let chart;
function updateChart() {
  const ctx = document.getElementById("moodChart");
  const labels = moodData.map(e => e.date);
  const values = moodData.map(e => e.mood);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Mood Over Time",
        data: values,
        borderWidth: 2
      }]
    },
    options: { responsive: true }
  });
}

renderHistory();
generateInsights();
updateChart();
