let puzzles = [];
let currentIndex = 0;

const puzzleImage = document.getElementById("puzzle-image");
const guessInput = document.getElementById("guess");
const checkButton = document.getElementById("check");
const nextButton = document.getElementById("next");
const feedback = document.getElementById("feedback");
const answerBlocks = document.getElementById("answer-blocks");




async function loadPuzzles() {
  const response = await fetch("puzzles.json");
  puzzles = await response.json();
  showPuzzle();
}

function buildBlocks(answer) {
  answerBlocks.innerHTML = "";
  for (const letter of answer) {
    const box = document.createElement("span");
    box.className = "block";
    answerBlocks.appendChild(box);
  }
} 
function showPuzzle() {
  const puzzle = puzzles[currentIndex];
  puzzleImage.src = puzzle.image;
  guessInput.value = "";
  feedback.textContent = "";
  buildBlocks(puzzle.answer);
}

checkButton.addEventListener("click", function () {
  const playerGuess = guessInput.value.toLowerCase().trim();
  const correctAnswer = puzzles[currentIndex].answer;

  if (playerGuess === correctAnswer) {
    feedback.textContent = "Correct!";
  } else {
    feedback.textContent = "Try again.";
  }
});

nextButton.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % puzzles.length;
  showPuzzle();
});

loadPuzzles();