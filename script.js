let number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let gameOver = false;

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);

    if (gameOver) return;

    if (!Number.isInteger(guess) || guess < 1 || guess > 1000) {
        document.getElementById("message").innerHTML =
            "Enter a number between 1 and 100!";
        return;
    }

    attempts++;
    document.getElementById("count").innerHTML = attempts;

    if (guess === number) {
        document.getElementById("message").innerHTML =
            "Congratulations! You won in " + attempts + " attempts!";
        gameOver = true;

    } else if (attempts === 7) {
        document.getElementById("message").innerHTML =
            "Game Over! The number was " + number;
        gameOver = true;

    } else if (guess < number) {
        document.getElementById("message").innerHTML =
            "Too low! Try again.";

    } else {
        document.getElementById("message").innerHTML =
            "Too high! Try again.";
    }

    document.getElementById("guess").value = "";
}

function restartGame() {

    number = Math.floor(Math.random() * 1000) + 1;
    attempts = 0;
    gameOver = false;

    document.getElementById("count").innerHTML = 0;
    document.getElementById("message").innerHTML = "Good luck!";
    document.getElementById("guess").value = "";
}