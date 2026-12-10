let puzzles = [];
let currentIndex = 0;
let currentGuess = "";


const puzzleImage = document.getElementById("puzzle-image");
const guessInput = document.getElementById("guess");
const checkButton = document.getElementById("check");
const nextButton = document.getElementById("next");
const feedback = document.getElementById("feedback");
const answerBlocks = document.getElementById("answer-blocks");
const letterPool = document.getElementById("letter-pool");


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

function addLetter(letter) {
  const answer = puzzles[currentIndex].answer;
  if (currentGuess.length < answer.length) {
    currentGuess = currentGuess + letter;
    updateBlocks();
  }
}

function updateBlocks() {
  const boxes = answerBlocks.children;
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].textContent = currentGuess[i] || "";
  }
}

function buildKeyboard() {
  letterPool.innerHTML = "";
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  for (const letter of alphabet) {
    const button = document.createElement("button");
    button.className = "letter";
    button.textContent = letter;
     button.addEventListener("click", function () {
      addLetter(letter);
    });
    letterPool.appendChild(button);
  }
}

function showPuzzle() {
  currentGuess = "";
  const puzzle = puzzles[currentIndex];
  puzzleImage.src = puzzle.image;
  guessInput.value = "";
  feedback.textContent = "";
  buildBlocks(puzzle.answer);
  buildKeyboard();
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