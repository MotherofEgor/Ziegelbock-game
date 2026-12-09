const correctAnswer = "ziegelbock";


const guessInput = document.getElementById("guess");
const checkButton = document.getElementById("check");
const feedback = document.getElementById("feedback");

checkButton.addEventListener("click",function () {
    const playerGuess = guessInput.value.toLowerCase().trim();
    console.log("Guess:", playerGuess, "| Answer:", correctAnswer);

    if (playerGuess === correctAnswer) {
    feedback.textContent = "Correct!";
  } else {
    feedback.textContent = "Try again.";
    }
});
