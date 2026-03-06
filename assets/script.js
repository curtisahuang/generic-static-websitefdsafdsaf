document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");

  function activate(key) {
    tabs.forEach((t) => {
      const active = t.dataset.tab === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    panels.forEach((p) => {
      p.classList.toggle("active", p.dataset.panel === key);
    });
  }

  tabs.forEach((t) =>
    t.addEventListener("click", () => activate(t.dataset.tab || "uk"))
  );

  // Deep-linking: open correct tab if #recipe-us in URL
  if (location.hash === "#recipe-us") activate("us");
  else activate("uk");

  const jokeText = document.getElementById("joke-text");
  const newJokeBtn = document.getElementById("new-joke");
  const jokes = [
    "Why did the pancake get promoted? Because it always rose to the occasion.",
    "I tried to tell a hot dog joke… but it was the wurst.",
    "My burger told me a secret… it was on a need-to-‘meat’ basis.",
    "I’m reading a book about butter. It’s hard to put down.",
    "I asked the chef if the pancakes were good. He said: ‘They’re flipping great.’"
  ];

  function pickJoke() {
    if (!jokeText) return "";
    const current = jokeText.textContent || "";
    const options = jokes.filter((j) => j !== current);
    const pool = options.length ? options : jokes;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function setJoke() {
    if (!jokeText) return;
    jokeText.textContent = pickJoke();
  }

  if (jokeText) {
    setJoke();
    if (newJokeBtn) newJokeBtn.addEventListener("click", setJoke);
  }

  console.log("Smash Burgers site loaded");
});