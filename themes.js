// THEMES
const themes = [
  {
    bg: "#111",
    text: "#fff",
    card: "#1e1e1e",
    accent: "#ff7f50"
  },
  {
    bg: "#f5f5f5",
    text: "#111",
    card: "#fff",
    accent: "#0077ff"
  },
  {
    bg: "#0f0f1f",
    text: "#c6e2ff",
    card: "#1a1a2e",
    accent: "#6a5acd"
  }
];

let currentTheme = 0;
const themeBtn = document.getElementById("themeToggle");

themeBtn.onclick = () => {
  currentTheme = (currentTheme + 1) % themes.length;
  applyTheme();
  localStorage.setItem("theme", currentTheme);
};

function applyTheme() {
  const t = themes[currentTheme];
  document.documentElement.style.setProperty("--bg", t.bg);
  document.documentElement.style.setProperty("--text", t.text);
  document.documentElement.style.setProperty("--card", t.card);
  document.documentElement.style.setProperty("--accent", t.accent);
}

// Load stored theme
if (localStorage.getItem("theme")) {
  currentTheme = Number(localStorage.getItem("theme"));
}
applyTheme();
