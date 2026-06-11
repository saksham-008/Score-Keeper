const player1Btn = document.querySelector('#player1Btn');
const player2Btn = document.querySelector('#player2Btn');
const resetBtn = document.querySelector('#resetBtn');
const player1Display = document.querySelector('#player1Display');
const player2Display = document.querySelector('#player2Display');
const winningScoreSelect = document.querySelector('#playto');

let player1Score = 0;
let player2Score = 0;
let winningScore = 5;
let isGameOver = false;

player1Btn.addEventListener('click', function() {
    if (!isGameOver) {
        player1Score += 1;
        if (player1Score === winningScore) {
            isGameOver = true;
            player1Display.classList.add('has-text-success');
            player2Display.classList.add('has-text-danger');
            player1Btn.disabled = true;
            player2Btn.disabled = true;
        }
        player1Display.textContent = player1Score;
    }
});

player2Btn.addEventListener('click', function() {
    if (!isGameOver) {
        player2Score += 1;
        if (player2Score === winningScore) {
            isGameOver = true;
            player2Display.classList.add('has-text-success');
            player1Display.classList.add('has-text-danger');
            player1Btn.disabled = true;
            player2Btn.disabled = true;
        }
        player2Display.textContent = player2Score;
    }
});

winningScoreSelect.addEventListener('change', function() {
    winningScore = parseInt(this.value);
    reset();
});

resetBtn.addEventListener('click', reset);

function reset() {
    player1Score = 0;
    player2Score = 0;
    isGameOver = false;
    player1Display.textContent = player1Score;
    player2Display.textContent = player2Score;
    player1Display.classList.remove('has-text-success', 'has-text-danger');
    player2Display.classList.remove('has-text-success', 'has-text-danger');
    player1Btn.disabled = false;
    player2Btn.disabled = false;
}