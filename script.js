// Progress bar demo
let progress = 0;
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressBtn = document.getElementById("progressBtn");

progressBtn.addEventListener("click", () => {
  if (progress < 100) {
    progress += 10;
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "% bajarildi";
  }
});

// Mock test demo
const startMock = document.getElementById("startMock");
const questionArea = document.getElementById("questionArea");
const questionText = document.getElementById("questionText");
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultText = document.getElementById("resultText");

const questions = [
  { q: "What is the capital of England?", options: ["Paris", "London", "Berlin"], answer: "London" },
  { q: "Choose the correct form: 'She ___ to school yesterday.'", options: ["go", "went", "gone"], answer: "went" }
];

let current = 0;
let score = 0;

startMock.addEventListener("click", () => {
  questionArea.classList.remove("hidden");
  showQuestion();
});

function showQuestion() {
  questionText.textContent = questions[current].q;
  answersDiv.innerHTML = "";
  questions[current].options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "btn btn-outline small";
    btn.onclick = () => checkAnswer(opt);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === questions[current].answer) {
    score++;
  }
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    showQuestion();
    nextBtn.classList.add("hidden");
  } else {
    resultText.textContent = `Natija: ${(score / questions.length * 100).toFixed(0)}% to‘g‘ri`;
    nextBtn.classList.add("hidden");
  }
});

// Writing feedback demo
const writingInput = document.getElementById("writingInput");
const writingCheck = document.getElementById("writingCheck");
const writingResult = document.getElementById("writingResult");

writingCheck.addEventListener("click", () => {
  const text = writingInput.value;
  if (text.length < 20) {
    writingResult.textContent = "Matn juda qisqa, ko‘proq yozing.";
  } else {
    writingResult.textContent = "Matn qabul qilindi. Keyinroq AI feedback qo‘shiladi.";
  }
});
