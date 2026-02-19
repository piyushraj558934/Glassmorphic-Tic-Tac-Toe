const boxes = document.querySelectorAll(".box");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

function handleBoxClick(e) {
    const box = e.target;
    const index = box.dataset.index;

    if (board[index] !== "" || !isGameActive) return;

    // Update state and UI
    board[index] = currentPlayer;
    box.innerText = currentPlayer;
    box.classList.add(currentPlayer === "X" ? "mark-x" : "mark-o");
    
    checkResult();
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winPatterns.length; i++) {
        const [a, b, c] = winPatterns[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            highlightWin(a, b, c);
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = `Winner: Player ${currentPlayer}`;
        statusText.style.color = currentPlayer === "X" ? "var(--primary-x)" : "var(--primary-o)";
        statusText.style.borderColor = currentPlayer === "X" ? "var(--primary-x)" : "var(--primary-o)";
        endGame();
        return;
    }

    if (!board.includes("")) {
        statusText.innerText = "Game Draw!";
        statusText.style.color = "#fbbf24";
        endGame();
        return;
    }

    // Switch Player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function highlightWin(a, b, c) {
    [a, b, c].forEach(i => boxes[i].classList.add("win-highlight"));
    boxes.forEach(box => box.style.pointerEvents = "none");
}

function endGame() {
    isGameActive = false;
    resetBtn.classList.add("visible");
}

function resetGame() {
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    
    statusText.innerText = "Player X's Turn";
    statusText.style.color = "#94a3b8";
    statusText.style.borderColor = "var(--glass-border)";
    
    resetBtn.classList.remove("visible");
    
    boxes.forEach(box => {
        box.innerText = "";
        box.className = "box";
        box.style.pointerEvents = "all";
    });
}

boxes.forEach(box => box.addEventListener("click", handleBoxClick));
resetBtn.addEventListener("click", resetGame);
// Staggered entrance for the boxes
function animateIntro() {
    boxes.forEach((box, index) => {
        box.style.opacity = "0";
        box.style.transform = "scale(0.5)";
        
        setTimeout(() => {
            box.style.transition = "all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            box.style.opacity = "1";
            box.style.transform = "scale(1)";
        }, 800 + (index * 100)); // Staggers each box by 100ms
    });
}

// Run on load
window.addEventListener('DOMContentLoaded', animateIntro);