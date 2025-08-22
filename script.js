// ================= GLOBAL VARIABLES ==================
const board = document.getElementById("gameBoard");
const timerEl = document.getElementById("timer");
const roundEl = document.getElementById("round");
const restartBtn = document.getElementById("restartBtn");

const bgMusic = document.getElementById("bgMusic");
const flipSound = new Audio("assets/music/flip.mp3");
const matchSound = new Audio("assets/music.mp3");
const winSound = new Audio("assets/music/win.mp3");
const loseSound = new Audio("assets/music/lose.mp3");

// Volume control
flipSound.volume = 0.4;
matchSound.volume = 0.6;
winSound.volume = 0.8;
loseSound.volume = 0.8;

const allImages = [
  "blue.jpg", "grey.jpg", "orange.jpg", "pink.jpg",
  "purple.jpg", "red.jpg", "yellow.jpg", "green.jpg"
];

let flipped = [];
let matched = 0;
let round = 1;
const maxRound = 3;
let timer;
let timeLeft = 20;

// ================= INIT BOARD ==================
function initBoard() {
  board.innerHTML = "";
  flipped = [];
  matched = 0;

  // Tentukan jumlah pasangan per round
  let pairs = 4;
  if (round === 2) pairs = 6;
  if (round === 3) pairs = 8;

  // Ambil gambar sesuai pairs
  let selectedImages = allImages.slice(0, pairs);
  let cardsArray = [...selectedImages, ...selectedImages];
  cardsArray.sort(() => 0.5 - Math.random());

  // Grid fix (selalu 4 kolom)
  board.style.gridTemplateColumns = `repeat(4, 100px)`;

  // Buat kartu
  cardsArray.forEach(img => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="front"></div>
      <div class="back" style="background-image: url('assets/${img}')"></div>
    `;
    card.addEventListener("click", () => flipCard(card, img));
    board.appendChild(card);
  });
}

// ================= TIMER ==================
function startTimer() {
  clearInterval(timer);

  // Atur waktu sesuai round
  if (round === 1) timeLeft = 20;
  if (round === 2) timeLeft = 30;
  if (round === 3) timeLeft = 50;

  timerEl.textContent = `⏱ Time left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏱ Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);

      // tampilkan "Time Out" + tombol restart di tengah
      board.innerHTML = `
        <div style="
          display: flex; 
          flex-direction: column;
          align-items: center; 
          justify-content: center; 
          width: 100%; 
          height: 100%;
          font-size: 24px;
          gap: 20px;
        ">
          <div>⏳ Time out!</div>
          <button id="restartBtnTemp" style="
            padding: 10px 20px;
            font-size: 16px;
            background: #222;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
          ">🔄 Restart</button>
        </div>
      `;

      // event tombol restart (khusus versi timeout)
      document.getElementById("restartBtnTemp").addEventListener("click", () => {
        round = 1;
        startNewRound();
      });
    }
  }, 1000);
}

// ================= ROUND RESET ==================
function startNewRound() {
  roundEl.textContent = `🏆 Round: ${round}/${maxRound}`;
  initBoard();
  startTimer();
  restartBtn.classList.add("hidden");

  // Reset posisi tombol restart
  restartBtn.style.position = "static";
  restartBtn.style.transform = "none";
}

// ================= GAME LOGIC ==================
function flipCard(card, img) {
  if (flipped.length < 2 && !card.classList.contains("flip")) {
    card.classList.add("flip");
    flipped.push({ card, img });

    if (flipped.length === 2) {
      setTimeout(checkMatch, 700);
    }
  }
}

function checkMatch() {
  const [first, second] = flipped;

  if (first.img === second.img) {
    matched++;
    const neededMatches = allImages.slice(0, round === 1 ? 4 : round === 2 ? 6 : 8).length;

    if (matched === neededMatches) {
      clearInterval(timer);

      if (round < maxRound) {
        round++;
        startNewRound();
      } else {
        board.innerHTML = "<h2 style='text-align:center;'>🎉 Congratulation ! CODE : S345SD6</h2>";
      }
    }
  } else {
    first.card.classList.remove("flip");
    second.card.classList.remove("flip");
  }

  flipped = [];
}

// ================= RESTART BUTTON ==================
restartBtn.addEventListener("click", () => {
  round = 1;
  startNewRound();
});

// ================= START SCREEN ==================
const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  // Animasi keluar
  startScreen.classList.add("fade-out");

  // Mainkan musik bg
  if (bgMusic.paused) {
    bgMusic.play().catch(err => console.log("Audio play error:", err));
  }

  // Delay agar animasi selesai dulu
  setTimeout(() => {
    startScreen.style.display = "none";
    startNewRound();
  }, 1000);
});

