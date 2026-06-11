const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6],            // diagonais
];

const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("reset-score");
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-draw"),
};

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
const scores = { X: 0, O: 0, draw: 0 };

function setStatus(html) {
  statusEl.innerHTML = html;
}

function updateTurnStatus() {
  const cls = currentPlayer === "X" ? "turn-x" : "turn-o";
  setStatus(`Vez do jogador <strong class="${cls}">${currentPlayer}</strong>`);
}

function checkWinner() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function endGame(result) {
  gameOver = true;
  cells.forEach((cell) => (cell.disabled = true));

  if (result) {
    result.line.forEach((i) => cells[i].classList.add("win"));
    scores[result.player]++;
    scoreEls[result.player].textContent = scores[result.player];
    const cls = result.player === "X" ? "turn-x" : "turn-o";
    setStatus(`🎉 Jogador <strong class="${cls}">${result.player}</strong> venceu!`);
  } else {
    scores.draw++;
    scoreEls.draw.textContent = scores.draw;
    setStatus("🤝 Deu velha! Empate.");
  }
}

function handleMove(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("filled", currentPlayer.toLowerCase());
  cell.disabled = true;

  const result = checkWinner();
  if (result) {
    endGame(result);
  } else if (board.every(Boolean)) {
    endGame(null);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurnStatus();
  }
}

function restart() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("filled", "x", "o", "win");
  });
  updateTurnStatus();
}

function resetScore() {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  scoreEls.X.textContent = "0";
  scoreEls.O.textContent = "0";
  scoreEls.draw.textContent = "0";
  restart();
}

cells.forEach((cell) => cell.addEventListener("click", handleMove));
restartBtn.addEventListener("click", restart);
resetScoreBtn.addEventListener("click", resetScore);
