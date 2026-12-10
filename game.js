let puzzles = [];
let currentIndex = 0;
let currentGuess = "";
let startTime = 0;
let timerId = null;
let solved = false;


const puzzleImage = document.getElementById("puzzle-image");
const nextButton = document.getElementById("next");
const feedback = document.getElementById("feedback");
const answerBlocks = document.getElementById("answer-blocks");
const letterPool = document.getElementById("letter-pool");
const deleteButton = document.getElementById("delete");
const clearButton = document.getElementById("clear");
const gameArea = document.getElementById("game-area");
const startButton = document.getElementById("start");
const timerDisplay = document.getElementById("timer");



async function loadPuzzles() {
  const response = await fetch("puzzles.json");
  puzzles = await response.json();
  showPuzzle();
}

function buildBlocks(answer) {
  answerBlocks.innerHTML = "";
  for (let i = 0; i < answer.length; i++) {
    const box = document.createElement("span");
    box.className = "block";
    box.addEventListener("click", function () {
      removeLetterAt(i);
    });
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
    checkGuess();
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

function removeLetter() {
  currentGuess = currentGuess.slice(0, -1);
  updateBlocks();
}

function showPuzzle() {
  solved = false;
  clearInterval(timerId);
  timerDisplay.textContent = "0:00";
  gameArea.classList.add("hidden");
  startButton.classList.remove("hidden");
  currentGuess = "";
  const puzzle = puzzles[currentIndex];
  puzzleImage.src = puzzle.image;
  feedback.textContent = "";
  buildBlocks(puzzle.answer);
  buildKeyboard();
}

function removeLetterAt(index) {
  currentGuess = currentGuess.slice(0, index) + currentGuess.slice(index + 1);
  updateBlocks();
}

function clearGuess() {
  currentGuess = "";
  updateBlocks();
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes + ":" + String(seconds).padStart(2, "0");
}

function startTimer() {
  startTime = Date.now();
  timerId = setInterval(function () {
    timerDisplay.textContent = formatTime(Date.now() - startTime);
  }, 250);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  return Date.now() - startTime;
}

function checkGuess() {
  const answer = puzzles[currentIndex].answer;
  if (currentGuess.length < answer.length) {
    feedback.textContent = "";
    return;
  }
   if (currentGuess === answer) {
    if (!solved) {
      const time = stopTimer();
      solved = true;
      feedback.textContent = "Correct! Time: " + formatTime(time);
    } else {
      feedback.textContent = "Correct!";
    }
  } else {
    feedback.textContent = "Try again.";
  }
}


nextButton.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % puzzles.length;
  showPuzzle();
});

deleteButton.addEventListener("click", removeLetter);

clearButton.addEventListener("click", clearGuess);

document.addEventListener("keydown", function (event) {
  
  if (gameArea.classList.contains("hidden")) {
    return;
  }
   const key = event.key.toLowerCase();

  if (key === "backspace") {
    removeLetter();
  } else if (key.length === 1 && "abcdefghijklmnopqrstuvwxyz".includes(key)) {
    addLetter(key);
  }
});

startButton.addEventListener("click", function () {
  gameArea.classList.remove("hidden");
  startButton.classList.add("hidden");
  startTimer();
});

loadPuzzles();