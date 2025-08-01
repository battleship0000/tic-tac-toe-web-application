let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let isAIMode = false;
let scores = { X: 0, O: 0, draws: 0 };

const winCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const resetBtn = document.getElementById('reset-btn');
    const newGameBtn = document.getElementById('new-game-btn');
    const pvpModeBtn = document.getElementById('pvp-mode');
    const pveModeBtn = document.getElementById('pve-mode');

    cells.forEach(cell => {
        cell.addEventListener('click', () => handleCellClick(cell));
    });

    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', startNewGame);
    pvpModeBtn.addEventListener('click', () => setGameMode(false));
    pveModeBtn.addEventListener('click', () => setGameMode(true));
});

function handleCellClick(cell) {
    const index = cell.getAttribute('data-index');
    if (gameBoard[index] === '' && gameActive) {
        makeMove(index);
        if (isAIMode && gameActive && currentPlayer === 'O') {
            setTimeout(makeAIMove, 500);
        }
    }
}

function makeMove(index) {
    gameBoard[index] = currentPlayer;
    document.querySelector(`[data-index="${index}"]`).textContent = currentPlayer;
    if (checkWin()) {
        updateScore(currentPlayer);
        gameActive = false;
        displayMessage(`Player ${currentPlayer} wins!`);
    } else if (checkDraw()) {
        updateScore('draws');
        gameActive = false;
        displayMessage("It's a draw!");
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updatePlayerTurn();
    }
}

function makeAIMove() {
    const emptyIndices = gameBoard.reduce((acc, cell, index) => 
        cell === '' ? [...acc, index] : acc, []);
    if (emptyIndices.length > 0) {
        const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        makeMove(randomIndex);
    }
}

function checkWin() {
    return winCombinations.some(combination => {
        return combination.every(index => gameBoard[index] === currentPlayer);
    });
}

function checkDraw() {
    return !gameBoard.includes('');
}

function updateScore(player) {
    if (player === 'draws') {
        scores.draws++;
        document.getElementById('score-draw').textContent = scores.draws;
    } else {
        scores[player]++;
        document.getElementById(`score-${player.toLowerCase()}`).textContent = scores[player];
    }
}

function displayMessage(message) {
    document.getElementById('game-message').textContent = message;
}

function updatePlayerTurn() {
    document.getElementById('current-player-text').textContent = `Player ${currentPlayer}'s Turn`;
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');
    document.getElementById('game-message').textContent = '';
    updatePlayerTurn();
}

function startNewGame() {
    resetGame();
    scores = { X: 0, O: 0, draws: 0 };
    document.getElementById('score-x').textContent = '0';
    document.getElementById('score-o').textContent = '0';
    document.getElementById('score-draw').textContent = '0';
}

function setGameMode(aiMode) {
    isAIMode = aiMode;
    document.getElementById('pvp-mode').classList.toggle('active', !aiMode);
    document.getElementById('pve-mode').classList.toggle('active', aiMode);
    startNewGame();
}