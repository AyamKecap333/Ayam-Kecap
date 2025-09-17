const questions = [
  {
    question: "siapa penemu sound horeg",
    options: ["thomas alva edi sound"],
    answer: 0
  },
  {
    question: "siapa tan malaka?",
    options: ["Tan Malaka (2 Juni 1897 – 21 Februari 1949) adalah seorang tentara Marxis, pendiri Persatuan Perjuangan dan Partai Murba, gerilyawan dan mata-mata, filsuf, pejuang Indonesia, dan pahlawan nasional.[1] Tempo memberikan penghargaan kepada beliau sebagai “Bapak Republik Indonesia"],
    answer: 0
  },
  {
    question: "sebutkan presiden dan wakil presidan indonesia dari 1 sampai 8",
    options: ["soekarno dan moh. hatta, soeharto dan Sri Sultan Hamengkubuwono IX, Bacharuddin Jusuf Habibie tidak memiliki wakil presiden, KH. Abdurrahman Wahid dan Megawati Soekarnoputri, Megawati Soekarnoputri dan Hamzah Haz, Susilo Bambang Yudhoyono dan Muhammad Jusuf Kalla, Joko Widodo dan Ma’ruf Amin, Prabowo Subianto dan Gibran Rakabuming Raka"],
    answer: 1
  },
  // Tambahkan lebih banyak soal di sini
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function startQuiz() {
  document.getElementById('quiz-box').classList.remove('hidden');
  document.getElementById('result-box').classList.add('hidden');
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  document.getElementById('time').textContent = timeLeft;
  timer = setInterval(updateTimer, 1000);

  const q = questions[currentQuestion];
  document.getElementById('question').textContent = q.question;

  const optionsBox = document.getElementById('options');
  optionsBox.innerHTML = '';
  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index);
    optionsBox.appendChild(btn);
  });
}

function updateTimer() {
  timeLeft--;
  document.getElementById('time').textContent = timeLeft;
  if (timeLeft <= 0) {
    clearInterval(timer);
    nextQuestion();
  }
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score += 10;
  }
  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz-box').classList.add('hidden');
  document.getElementById('result-box').classList.remove('hidden');
  document.getElementById('score').textContent = score;
}

// Mulai kuis saat halaman dimuat
window.onload = startQuiz;
