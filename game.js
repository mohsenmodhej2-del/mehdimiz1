// پازلِ کشویی ۳×۳
// وضعیتِ تخته یک آرایهٔ ۹تایی است: عددهای ۱ تا ۸ و یک صفر که «خانهٔ خالی» است.
// چیدمانِ برنده: [1, 2, 3, 4, 5, 6, 7, 8, 0]

const SIZE = 3;
const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 0];

let board = SOLVED.slice();
let started = false;

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const shuffleBtn = document.getElementById('shuffleBtn');

// تخته را روی صفحه می‌کشد
function render() {
  boardEl.innerHTML = '';
  board.forEach((value, index) => {
    const tile = document.createElement('button');
    tile.className = value === 0 ? 'tile blank' : 'tile';
    tile.textContent = value === 0 ? '' : value;
    tile.addEventListener('click', () => tryMove(index));
    boardEl.appendChild(tile);
  });
}

// اگر خانهٔ کلیک‌شده کنارِ خانهٔ خالی باشد، جابه‌جا می‌کند
function tryMove(index) {
  if (!started) return;
  const blank = board.indexOf(0);
  if (isNeighbor(index, blank)) {
    [board[index], board[blank]] = [board[blank], board[index]];
    render();
    checkWin();
  }
}

// آیا دو خانه در تخته همسایه‌اند؟
function isNeighbor(a, b) {
  const rowA = Math.floor(a / SIZE);
  const colA = a % SIZE;
  const rowB = Math.floor(b / SIZE);
  const colB = b % SIZE;
  return Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1;
}

// از چیدمانِ برنده شروع می‌کند و ۱۰۰ حرکتِ تصادفیِ مجاز می‌زند
// تا پازل همیشه حل‌شدنی بماند
function shuffle() {
  board = SOLVED.slice();
  let previousBlank = -1;
  for (let i = 0; i < 100; i++) {
    const blank = board.indexOf(0);
    const neighbors = [];
    for (let j = 0; j < 9; j++) {
      if (isNeighbor(j, blank) && j !== previousBlank) neighbors.push(j);
    }
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[pick], board[blank]] = [board[blank], board[pick]];
    previousBlank = blank;
  }
  started = true;
  statusEl.textContent = 'خانه‌ها را کنارِ جای خالی بزن تا مرتب شوند.';
  render();
}

// آیا چیدمان با چیدمانِ برنده یکی است؟
function checkWin() {
  const won = board.every((value, index) => value === SOLVED[index]);
  if (won) {
    started = false;
    statusEl.textContent = 'بردی! 🎉';
  }
}

shuffleBtn.addEventListener('click', shuffle);

render();
