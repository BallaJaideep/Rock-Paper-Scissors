// Game config
const COMP_ITEMS = ["rock.webp", "paper.webp", "scissor.avif"];
const MAX_ROUNDS = 5;

// DOM elements
const countdownDiv = document.getElementById("countdown");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorBtn = document.getElementById("scissor");

const computerImg = document.getElementById("computer");
const humanImg = document.getElementById("human");

const humanScoreSpan = document.getElementById("humanScore");
const computerScoreSpan = document.getElementById("computerScore");
const resultMessageDiv = document.getElementById("resultMessage");

// Optional: if you have these in HTML
const roundNumberSpan = document.getElementById("roundNumber");
const totalRoundsSpan = document.getElementById("totalRounds");

// Scores & state
let humanScore = 0;
let computerScore = 0;
let currentRound = 0;
let gameActive = false; // true only after 1-2-3-Go

// Init total rounds text if element exists
if (totalRoundsSpan) {
    totalRoundsSpan.textContent = MAX_ROUNDS;
}

// Disable choice buttons initially
disableChoices();

function disableChoices() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorBtn.disabled = true;
}

function enableChoices() {
    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorBtn.disabled = false;
}

function updateRoundUI() {
    if (roundNumberSpan) {
        roundNumberSpan.textContent = currentRound;
    }
}

// Full reset (scores + images + rounds, but no countdown)
function resetGame() {
    humanScore = 0;
    computerScore = 0;
    currentRound = 0;
    gameActive = false;

    humanScoreSpan.textContent = 0;
    computerScoreSpan.textContent = 0;
    updateRoundUI();

    computerImg.src = "computer.png";
    humanImg.src = "human.png";
    countdownDiv.textContent = "";
    resultMessageDiv.textContent = 'Click "Start Game" to begin.';

    disableChoices();
}

// ---------- START BUTTON → 1,2,3,Go! ----------
startBtn.addEventListener("click", () => {
    // fresh game
    resetGame();

    let count = 1;
    countdownDiv.textContent = count;
    resultMessageDiv.textContent = "Get ready...";

    const interval = setInterval(() => {
        count++;

        if (count <= 3) {
            // show 2 then 3
            countdownDiv.textContent = count;
        } else if (count === 4) {
            countdownDiv.textContent = "Go!";
        } else {
            clearInterval(interval);
            countdownDiv.textContent = "";
            gameActive = true;
            enableChoices();
            resultMessageDiv.textContent = "Choose Rock, Paper or Scissor!";
        }
    }, 1000);
});

// RESET button → full reset, wait for Start again
resetBtn.addEventListener("click", resetGame);


// ---------- MAIN GAME FUNCTION ----------
function playRound(userChoice) {
    if (!gameActive) return;                // don't play before Go!
    if (currentRound >= MAX_ROUNDS) return; // match finished

    const computerChoice = COMP_ITEMS[Math.floor(Math.random() * COMP_ITEMS.length)];

    // Show chosen images
    humanImg.src = userChoice;
    computerImg.src = computerChoice;

    const result = checkResult(userChoice, computerChoice);

    if (result === "win") {
        humanScore++;
        humanScoreSpan.textContent = humanScore;
        resultMessageDiv.textContent = "You WIN 🎉";
    } else if (result === "lose") {
        computerScore++;
        computerScoreSpan.textContent = computerScore;
        resultMessageDiv.textContent = "Computer Won 😢";
    } else {
        resultMessageDiv.textContent = "It's a Draw 🤝";
    }

    // Increase round
    currentRound++;
    updateRoundUI();

    // Stop game if reached 5 rounds
    if (currentRound >= MAX_ROUNDS) {
        endMatch();
        return;
    }

    // Auto reset visuals after 1.5 sec for next round
    disableChoices();
    setTimeout(() => {
        if (!gameActive) return; // in case reset was pressed

        humanImg.src = "human.png";
        computerImg.src = "computer.png";
        resultMessageDiv.textContent = "Next round! Choose again 👇";
        enableChoices();
    }, 1500);
}


// Decide win/lose/draw
function checkResult(human, comp) {
    if (human === comp) return "draw";

    if (
        (human === "rock.webp" && comp === "scissor.avif") ||
        (human === "paper.webp" && comp === "rock.webp") ||
        (human === "scissor.avif" && comp === "paper.webp")
    ) {
        return "win";
    }
    return "lose";
}

// When 5 rounds are finished
function endMatch() {
    gameActive = false;
    disableChoices();

    let finalMessage = "";

    if (humanScore > computerScore) {
        finalMessage = `Game Over! YOU WIN 🎉 (You: ${humanScore} | Computer: ${computerScore})`;
    } else if (computerScore > humanScore) {
        finalMessage = `Game Over! COMPUTER WINS 😢 (You: ${humanScore} | Computer: ${computerScore})`;
    } else {
        finalMessage = `Game Over! IT'S A DRAW 🤝 (You: ${humanScore} | Computer: ${computerScore})`;
    }

    // Small delay so last round result is visible briefly
    setTimeout(() => {
        humanImg.src = "human.png";
        computerImg.src = "computer.png";
        resultMessageDiv.textContent = finalMessage;
    }, 1200);
}


// Buttons
rockBtn.addEventListener("click", () => playRound("rock.webp"));
paperBtn.addEventListener("click", () => playRound("paper.webp"));
scissorBtn.addEventListener("click", () => playRound("scissor.avif"));
