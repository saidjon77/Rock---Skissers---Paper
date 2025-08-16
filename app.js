const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const resultText = document.getElementById("result");

const wonEl = document.getElementById("won");
const lostEl = document.getElementById("lost");
const drawEl = document.getElementById("draw");

let won = 0;
let lost = 0;
let draw = 0;

const choices = ["rock", "scissors", "paper"];
const emojis = {
  rock: "👊",
  scissors: "✌️",
  paper: "🖐️"
};

function play(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  playerHand.textContent = emojis[playerChoice];
  computerHand.textContent = emojis[computerChoice];

  if (playerChoice === computerChoice) {
    resultText.textContent = "Durrang! 🤝";
    draw++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    resultText.textContent = "Tabriklaymiz, siz yutdingiz! 🎉";
    won++;
  } else {
    resultText.textContent = "Afsus, siz yutqazdingiz! 😢";
    lost++;
  }

  updateScore();
}

function updateScore() {
  wonEl.textContent = won;
  lostEl.textContent = lost;
  drawEl.textContent = draw;
}

function resetGame() {
  playerHand.textContent = "❔";
  computerHand.textContent = "❔";
  resultText.textContent = "Tanlang: 👊 ✌️ 🖐️";
}
