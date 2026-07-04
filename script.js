const objects = [
  { id: "apple", name: "apel", label: "Apel", color: "#ef4444", accent: "#47c96f", type: "apple" },
  { id: "ball", name: "bola", label: "Bola", color: "#1688df", accent: "#ffd24a", type: "ball" },
  { id: "star", name: "bintang", label: "Bintang", color: "#ffd24a", accent: "#ff9c2b", type: "star" },
  { id: "pencil", name: "pensil", label: "Pensil", color: "#ff9c2b", accent: "#facc15", type: "pencil" },
  { id: "fish", name: "ikan", label: "Ikan", color: "#38bdf8", accent: "#0ea5e9", type: "fish" },
  { id: "flower", name: "bunga", label: "Bunga", color: "#ff6fae", accent: "#47c96f", type: "flower" }
];

const state = {
  selectedObject: 0,
  answer: 1,
  score: 0,
  correctStreak: 0
};

const praise = [
  "Hebat! Jawabanmu benar.",
  "Pintar sekali! Lanjutkan.",
  "Bagus! Kamu menghitung dengan teliti.",
  "Mantap! Bintang untukmu."
];

const tryAgain = [
  "Coba hitung lagi satu per satu, ya.",
  "Hampir benar. Ayo periksa lagi bendanya.",
  "Tidak apa-apa, kita coba lagi pelan-pelan."
];

const board = document.getElementById("objectBoard");
const answerButtons = document.getElementById("answerButtons");
const objectChoices = document.getElementById("objectChoices");
const questionText = document.getElementById("questionText");
const messageBox = document.getElementById("messageBox");
const scoreText = document.getElementById("scoreText");
const stars = document.getElementById("stars");
const newQuestionBtn = document.getElementById("newQuestionBtn");
const resetBtn = document.getElementById("resetBtn");
const generateWorksheetBtn = document.getElementById("generateWorksheetBtn");
const printWorksheetBtn = document.getElementById("printWorksheetBtn");
const worksheetTitle = document.getElementById("worksheetTitle");
const questionTotal = document.getElementById("questionTotal");
const maxNumber = document.getElementById("maxNumber");
const worksheetObject = document.getElementById("worksheetObject");
const worksheetPreview = document.getElementById("worksheetPreview");
const worksheetList = document.getElementById("worksheetList");

function randomNumber(max = 10) {
  return Math.floor(Math.random() * max) + 1;
}

function randomObject() {
  return objects[Math.floor(Math.random() * objects.length)];
}

function objectById(id) {
  return objects.find((item) => item.id === id) || randomObject();
}

function objectSvg(item, index = 0, tiny = false) {
  const delay = tiny ? "0ms" : `${index * 35}ms`;
  const label = item.label.toLowerCase();

  if (item.type === "apple") {
    return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><path d="M55 22c8-12 21-11 23-10-5 12-14 16-23 10Z" fill="${item.accent}"/><path d="M51 20c-2 8-2 13 0 18" fill="none" stroke="#7a3e1a" stroke-width="7" stroke-linecap="round"/><path d="M50 34c22-16 45 2 35 32-7 22-23 30-35 20-13 10-29 2-36-20C4 36 28 18 50 34Z" fill="${item.color}" stroke="#9f1239" stroke-width="5"/><circle cx="32" cy="48" r="8" fill="#ffffff" opacity=".45"/></svg></div>`;
  }

  if (item.type === "ball") {
    return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><circle cx="50" cy="50" r="39" fill="${item.color}" stroke="#0b5fb4" stroke-width="5"/><path d="M18 48h64M50 12c-16 19-16 57 0 76M50 12c16 19 16 57 0 76" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="33" r="7" fill="#ffffff" opacity=".45"/></svg></div>`;
  }

  if (item.type === "star") {
    return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><path d="M50 9 62 36l30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3Z" fill="${item.color}" stroke="#e08b00" stroke-width="5" stroke-linejoin="round"/><circle cx="38" cy="42" r="5" fill="#ffffff" opacity=".65"/></svg></div>`;
  }

  if (item.type === "pencil") {
    return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><g transform="rotate(-35 50 50)"><rect x="24" y="34" width="52" height="24" rx="6" fill="${item.color}" stroke="#b45309" stroke-width="5"/><rect x="20" y="34" width="12" height="24" rx="4" fill="#ff6fae" stroke="#b45309" stroke-width="5"/><path d="M76 34 93 46 76 58Z" fill="#ffe0b2" stroke="#b45309" stroke-width="5"/><path d="M89 43 96 46 89 49Z" fill="#1f2937"/></g></svg></div>`;
  }

  if (item.type === "fish") {
    return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><path d="M20 50c16-22 45-23 62 0-17 23-46 22-62 0Z" fill="${item.color}" stroke="#0369a1" stroke-width="5"/><path d="M21 50 7 35v30Z" fill="${item.accent}" stroke="#0369a1" stroke-width="5" stroke-linejoin="round"/><circle cx="68" cy="43" r="5" fill="#1f2937"/><path d="M55 32c-5 10-5 26 0 36" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/></svg></div>`;
  }

  return `<div class="thing" style="animation-delay:${delay}"><svg viewBox="0 0 100 100" role="img" aria-label="${label}"><path d="M50 58v31" stroke="${item.accent}" stroke-width="8" stroke-linecap="round"/><path d="M49 76c-15-3-20 3-27 10 15 4 23 0 27-10Z" fill="${item.accent}"/><circle cx="50" cy="46" r="12" fill="#ffd24a" stroke="#b45309" stroke-width="4"/><g fill="${item.color}" stroke="#c02668" stroke-width="4"><circle cx="50" cy="23" r="14"/><circle cx="71" cy="38" r="14"/><circle cx="63" cy="63" r="14"/><circle cx="37" cy="63" r="14"/><circle cx="29" cy="38" r="14"/></g><circle cx="50" cy="46" r="12" fill="#ffd24a" stroke="#b45309" stroke-width="4"/></svg></div>`;
}

function renderObjects() {
  const item = objects[state.selectedObject];
  questionText.textContent = `Berapa jumlah ${item.name}?`;
  board.innerHTML = Array.from({ length: state.answer }, (_, index) => objectSvg(item, index)).join("");
}

function renderAnswers() {
  answerButtons.innerHTML = "";
  for (let number = 1; number <= 10; number += 1) {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = number;
    button.setAttribute("aria-label", `Jawaban ${number}`);
    button.addEventListener("click", () => checkAnswer(number));
    answerButtons.appendChild(button);
  }
}

function renderChoices() {
  objectChoices.innerHTML = "";
  objects.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = `choice-button${index === state.selectedObject ? " active" : ""}`;
    button.type = "button";
    button.textContent = item.label;
    button.addEventListener("click", () => {
      state.selectedObject = index;
      newQuestion();
      renderChoices();
    });
    objectChoices.appendChild(button);
  });
}

function renderStars() {
  stars.innerHTML = "";
  for (let index = 0; index < 5; index += 1) {
    const star = document.createElement("div");
    star.className = `star${index < state.correctStreak ? " filled" : ""}`;
    star.textContent = "*";
    stars.appendChild(star);
  }
}

function playTone(success) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const notes = success ? [523, 659, 784] : [392, 330];

  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, context.currentTime + index * 0.13);
    gain.gain.exponentialRampToValueAtTime(0.14, context.currentTime + index * 0.13 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + index * 0.13 + 0.12);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(context.currentTime + index * 0.13);
    oscillator.stop(context.currentTime + index * 0.13 + 0.13);
  });
}

function updateScore() {
  scoreText.textContent = state.score;
  renderStars();
}

function newQuestion() {
  state.answer = randomNumber(10);
  messageBox.textContent = "Hitung bendanya, lalu pilih angka yang sesuai.";
  renderObjects();
}

function checkAnswer(number) {
  if (number === state.answer) {
    state.score += 10;
    state.correctStreak = Math.min(5, state.correctStreak + 1);
    messageBox.textContent = praise[Math.floor(Math.random() * praise.length)];
    playTone(true);
    updateScore();
    window.setTimeout(newQuestion, 850);
    return;
  }

  state.correctStreak = Math.max(0, state.correctStreak - 1);
  messageBox.textContent = tryAgain[Math.floor(Math.random() * tryAgain.length)];
  playTone(false);
  updateScore();
}

function resetGame() {
  state.score = 0;
  state.correctStreak = 0;
  updateScore();
  newQuestion();
}

function worksheetItemTemplate(number, count, item) {
  const icons = Array.from({ length: count }, (_, index) => objectSvg(item, index, true)).join("");
  return `
    <div class="worksheet-item">
      <div class="worksheet-number">${number}</div>
      <div class="worksheet-objects" aria-label="${count} ${item.name}">${icons}</div>
      <div class="answer-box" aria-label="Kotak jawaban"></div>
    </div>
  `;
}

function generateWorksheet() {
  const title = worksheetTitle.value.trim() || "Ayo Berlatih Berhitung";
  const total = Number(questionTotal.value);
  const max = Number(maxNumber.value);
  const selected = worksheetObject.value;

  worksheetPreview.querySelector(".worksheet-title h2").textContent = title;
  worksheetList.innerHTML = "";

  for (let index = 1; index <= total; index += 1) {
    const item = selected === "random" ? randomObject() : objectById(selected);
    const count = randomNumber(max);
    worksheetList.insertAdjacentHTML("beforeend", worksheetItemTemplate(index, count, item));
  }
}

newQuestionBtn.addEventListener("click", newQuestion);
resetBtn.addEventListener("click", resetGame);
generateWorksheetBtn.addEventListener("click", generateWorksheet);
printWorksheetBtn.addEventListener("click", () => window.print());

renderAnswers();
renderChoices();
resetGame();
generateWorksheet();
