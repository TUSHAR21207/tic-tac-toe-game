let board = ["", "", "", "", "", "", "", "", ""];
let userSymbol = "";
let systemSymbol = "";
let gameActive = false;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// USER SYMBOL SELECT
function chooseSymbol(symbol) {
  userSymbol = symbol;
  systemSymbol = symbol === "X" ? "O" : "X";
  gameActive = true;
  statusText.innerText = "Your turn (RED)";
}

// USER MOVE
function makeMove(index) {
  if (!gameActive) return;
  if (board[index] !== "") return;

  board[index] = userSymbol;
  cells[index].innerText = userSymbol;
  cells[index].className = "cell red";

  if (checkWin(userSymbol)) {
    statusText.innerText = "🎉 You Win!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusText.innerText = "🤝 Draw!";
    gameActive = false;
    return;
  }

  statusText.innerText = "System thinking...";
  setTimeout(systemMove, 500);
}

// SYSTEM MOVE (SMART)
function systemMove() {
  if (!gameActive) return;

  let move =
    findWinningMove(systemSymbol) || // try to win
    findWinningMove(userSymbol) ||   // block user
    getCenter() ||                   // take center
    getRandomMove();                 // random

  board[move] = systemSymbol;
  cells[move].innerText = systemSymbol;
  cells[move].className = "cell blue";

  if (checkWin(systemSymbol)) {
    statusText.innerText = "😢 System Wins!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusText.innerText = "🤝 Draw!";
    gameActive = false;
    return;
  }

  statusText.innerText = "Your turn (RED)";
}

// CHECK WIN
function checkWin(symbol) {
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === symbol)
  );
}

// CHECK DRAW
function isDraw() {
  return board.every(cell => cell !== "");
}

// FIND WINNING / BLOCK MOVE
function findWinningMove(symbol) {
  for (let pattern of winPatterns) {
    let values = pattern.map(i => board[i]);
    if (
      values.filter(v => v === symbol).length === 2 &&
      values.includes("")
    ) {
      return pattern[values.indexOf("")];
    }
  }
  return null;
}

// TAKE CENTER IF FREE
function getCenter() {
  return board[4] === "" ? 4 : null;
}

// RANDOM MOVE
function getRandomMove() {
  let empty = board
    .map((v, i) => v === "" ? i : null)
    .filter(v => v !== null);

  return empty[Math.floor(Math.random() * empty.length)];
}

// RESET GAME
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => {
    cell.innerText = "";
    cell.className = "cell";
  });
  userSymbol = "";
  systemSymbol = "";
  gameActive = false;
  statusText.innerText = "Choose symbol again";
}