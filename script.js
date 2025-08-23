const board = document.getElementById("gameBoard");
const timerText = document.getElementById("timer");
const roundEl = document.getElementById("round");
const restartBtn = document.getElementById("restartBtn");
const gameContainer = document.getElementById("gameContainer");
const progressCircle = document.getElementById("progressCircle");

const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.2;
bgMusic.loop = true;
bgMusic.preload = "auto";

const flipSound = new Audio("assets/flipcard.mp3");
const matchSound = new Audio("assets/musik.mp3");
const winSound = new Audio("assets/music/win.mp3");
const loseSound = new Audio("assets/music/lose.mp3");

flipSound.volume = 1.0;
matchSound.volume = 0.6;
winSound.volume = 0.8;
loseSound.volume = 0.8;

const allImages = [
  "card1.png","card2.png","card3.png","card4.png",
  "card5.png","card6.png","card7.png","card8.png"
];

const scoreEl = document.getElementById("score");
const wrongEl = document.getElementById("wrong");
let score = 0;
let wrong = 0;
let flipped = [];
let matched = 0;
let round = 1;
const maxRound = 3;
let timer;
let timeLeft = 20;
let totalTime = 20;

// ------------------- Start Screen -------------------
const startScreen = document.getElementById("startScreen");
const continueBtn = document.getElementById("continueBtn");
const newGameBtn = document.getElementById("newGameBtn");
const levelBtn = document.getElementById("levelBtn");
const leaderboardBtn = document.getElementById("leaderboardBtn");

// ------------------- Board -------------------
function initBoard() {
  board.innerHTML = "";
  flipped = [];
  matched = 0;

  let pairs = 4;
  if (round === 2) pairs = 6;
  if (round === 3) pairs = 8;

  let selectedImages = allImages.slice(0, pairs);
  let cardsArray = [...selectedImages, ...selectedImages];
  cardsArray.sort(() => 0.5 - Math.random());

  let cols = Math.ceil(Math.sqrt(cardsArray.length));
  board.style.gridTemplateColumns = `repeat(${cols}, 100px)`;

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

// ------------------- Timer -------------------
function startTimer() {
  clearInterval(timer);

  if (round === 1) totalTime = 20;
  if (round === 2) totalTime = 30;
  if (round === 3) totalTime = 50;

  timeLeft = totalTime;
  updateCircle();

  timer = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;
    updateCircle();

    if (timeLeft <= 0) {
      clearInterval(timer);
      gameOver();
      loseSound.play();
    }
  }, 1000);
}

function updateCircle() {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (timeLeft / totalTime) * circumference;
  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = offset;
}

// ------------------- Start New Round -------------------
function startNewRound() {
  gameContainer.style.display = "block";
  roundEl.textContent = round;

  if (bgMusic.paused) {
    bgMusic.play().catch(err => console.log("Autoplay blocked:", err));
  }

  initBoard();
  startTimer();
}

// ------------------- Flip Card -------------------
function flipCard(card, img) {
  if (flipped.length < 2 && !card.classList.contains("flip")) {
    card.classList.add("flip");
    flipped.push({ card, img });
    flipSound.play();

    if (flipped.length === 2) {
      setTimeout(checkMatch, 700);
    }
  }
}

function checkMatch() {
  const [first, second] = flipped;

  if (first.img === second.img) {
    matched++;
    score += 10;
    scoreEl.textContent = score;
    matchSound.play();

    const neededMatches = allImages.slice(0, round === 1 ? 4 : round === 2 ? 6 : 8).length;
    if (matched === neededMatches) {
      clearInterval(timer);
      if (round < maxRound) {
        round++;
        startNewRound();
      } else {
        winSound.play();
        endGame(true); // ✅ Panggil endGame kalau menang
      }
    }
  } else {
    wrong++;
    score -= 5;
    if (score < 0) score = 0;
    wrongEl.textContent = wrong;
    scoreEl.textContent = score;

    first.card.classList.remove("flip");
    second.card.classList.remove("flip");
  }
  flipped = [];
}

// ------------------- Game Over -------------------
function gameOver() {
  clearInterval(timer);
  endGame(false); // ✅ Panggil endGame kalau kalah
}

function endGame(isWin) {
  // Sembunyikan elemen game (board + panel kiri + timer)
  gameContainer.style.display = "none";

  if (isWin) {
    document.getElementById("winScreen").style.display = "block";
    document.getElementById("rewardCode").textContent = `CODE: S345SD6`;
  } else {
    document.getElementById("loseScreen").style.display = "block";
  }
}

// Event restart
restartBtn.addEventListener("click", () => {
  document.getElementById("gameOverScreen").style.display = "none"; 
  gameContainer.style.display = "block"; 
  resetGame();
});

function resetGame() {
  clearInterval(timer); 
  round = 1;
  score = 0;
  wrong = 0;

  // reset tampilan UI
  timerText.textContent = timeLeft;
  roundEl.textContent = round;
  scoreEl.textContent = score;
  wrongEl.textContent = wrong;

  // reset board
  initBoard(); 

  // mulai timer
  startTimer();

  // pastikan musik tetap jalan
  if (bgMusic.paused) {
    bgMusic.play().catch(err => console.log("Autoplay blocked:", err));
  }
}


// ------------------- Tombol Menu -------------------
continueBtn.addEventListener("click", () => hideStartScreen());

newGameBtn.addEventListener("click", () => {
  hideStartScreen();
  round = 1;
  score = 0;
  wrong = 0;
  scoreEl.textContent = score;
  wrongEl.textContent = wrong;
  startNewRound();
});

levelBtn.addEventListener("click", () => alert("📌 Menu level belum dibuat"));
leaderboardBtn.addEventListener("click", () => alert("📊 Leaderboard coming soon!"));

// ------------------- Hide Start Screen -------------------
function hideStartScreen() {
  startScreen.classList.add("fade-out");
  setTimeout(() => {
    startScreen.style.display = "none";
  }, 1000);
}


// Restart button
document.getElementById("restartBtn").addEventListener("click", () => {
  location.reload();
});

// Say GM button
document.getElementById("sayGMBtn").addEventListener("click", () => {
  window.location.href = "https://ethos.vision/"; // nanti ganti ke link kamu
});
