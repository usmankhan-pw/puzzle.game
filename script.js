const puzzle = document.getElementById('puzzle');
const shuffleBtn = document.getElementById('shuffleBtn');
const timerDisplay = document.getElementById('timer');

let tiles = [1,2,3,4,5,6,7,8,null];
let seconds = 0;
let timerInterval = null;

// Start/reset timer
function startTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    timerDisplay.textContent = `⏱ Time: ${seconds}s`;
    timerInterval = setInterval(() => {
        seconds++;
        timerDisplay.textContent = `⏱ Time: ${seconds}s`;
    }, 1000);
}

// Create puzzle tiles
function createPuzzle() {
    puzzle.innerHTML = '';
    tiles.forEach((tile, index) => {
        const div = document.createElement('div');
        div.classList.add('tile');
        if(tile === null) {
            div.classList.add('empty');
        } else {
            div.textContent = tile;
            div.addEventListener('click', () => moveTile(index));
        }
        puzzle.appendChild(div);
    });
}

// Move tile if valid
function moveTile(index) {
    const emptyIndex = tiles.indexOf(null);
    const validMoves = [
        emptyIndex - 1 === index && emptyIndex % 3 !== 0,
        emptyIndex + 1 === index && index % 3 !== 0,
        emptyIndex - 3 === index,
        emptyIndex + 3 === index
    ];
    if(validMoves.includes(true)) {
        [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
        createPuzzle();
        checkWin();
    }
}

// Shuffle tiles and start timer
function shuffle() {
    for(let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    createPuzzle();
    startTimer();
}

// Check if puzzle is solved
function checkWin() {
    const win = tiles.slice(0,8).every((tile, index) => tile === index + 1);
    if(win) {
        clearInterval(timerInterval);
        setTimeout(() => alert(`🎉 Congratulations! You solved the puzzle in ${seconds} seconds!`), 100);
    }
}

shuffleBtn.addEventListener('click', shuffle);

// Initialize puzzle
createPuzzle();
