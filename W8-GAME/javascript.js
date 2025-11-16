// Rock–Paper–Scissors Game 

document.addEventListener("DOMContentLoaded", () => {
    
    let playerScore = 0;
    let computerScore = 0;
    let moves = 0;

    const buttons = document.querySelectorAll(".options button");
    const playerCount = document.querySelector(".p-count");
    const computerCount = document.querySelector(".c-count");
    const movesLeft = document.querySelector(".movesleft");
    const result = document.querySelector(".result");
    const reloadBtn = document.querySelector(".reload");

    const computerChoices = ["rock", "paper", "scissors"];

    // Main game button events
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const playerMove = button.classList.value;
            const computerMove = computerChoices[Math.floor(Math.random() * 3)];

            playRound(playerMove, computerMove);

            moves++;
            movesLeft.textContent = `Moves Left: ${10 - moves}`;

            if (moves === 10) {
                finishGame();
            }
        });
    });

    // Moves
    function playRound(player, computer) {
        if (player === computer) {
            result.textContent = "Draw!";
            return;
        }

        const playerWins =
            (player === "rock" && computer === "scissors") ||
            (player === "paper" && computer === "rock") ||
            (player === "scissors" && computer === "paper");

        if (playerWins) {
            playerScore++;
            playerCount.textContent = playerScore;
            result.textContent = "You Win!";
        } else {
            computerScore++;
            computerCount.textContent = computerScore;
            result.textContent = "Computer Wins!";
        }
    }

    // End game 
    function finishGame() {

        // Disable all move buttons
        buttons.forEach(button => button.disabled = true);

        // Final message
        if (playerScore > computerScore) {
            result.textContent = "Game Over — You Win the Match!";
        } else if (playerScore < computerScore) {
            result.textContent = "Game Over — Computer Wins the Match!";
        } else {
            result.textContent = "Game Over — It's a Tie!";
        }

        // Display reload button
        reloadBtn.textContent = "Play Again";
        reloadBtn.style.display = "block";

        reloadBtn.addEventListener("click", () => {
            window.location.reload();
        });
    }
});
