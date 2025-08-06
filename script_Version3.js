// Sentences to practice
const sentences = [
  "Practice makes perfect.",
  "The quick brown fox jumps over the lazy dog.",
  "Typing is a valuable skill.",
  "Welcome to TypingPro!",
  "Improve your typing speed and accuracy.",
  "Consistency is the key to mastery."
];

let currentSentence = "";
let timer = 0;
let interval = null;
let started = false;

const sentenceEl = document.getElementById('sentence');
const inputEl = document.getElementById('input');
const timerEl = document.getElementById('timer');
const accuracyEl = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart');

function getRandomSentence() {
  return sentences[Math.floor(Math.random() * sentences.length)];
}

function startTimer() {
  interval = setInterval(() => {
    timer++;
    timerEl.textContent = `Time: ${timer}s`;
  }, 1000);
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function calculateAccuracy(input, target) {
  let correct = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === target[i]) correct++;
  }
  return target.length === 0 ? 100 : Math.round((correct / target.length) * 100);
}

function loadSentence() {
  currentSentence = getRandomSentence();
  sentenceEl.textContent = currentSentence;
  inputEl.value = "";
  timer = 0;
  timerEl.textContent = `Time: 0s`;
  accuracyEl.textContent = `Accuracy: 100%`;
  started = false;
  if (interval) stopTimer();
}

inputEl.addEventListener('input', () => {
  if (!started) {
    startTimer();
    started = true;
  }
  let userInput = inputEl.value;
  let accuracy = calculateAccuracy(userInput, currentSentence);
  accuracyEl.textContent = `Accuracy: ${accuracy}%`;

  if (userInput === currentSentence) {
    stopTimer();
    accuracyEl.textContent += " ✅";
  }
});

restartBtn.addEventListener('click', loadSentence);

// Initialize on load
loadSentence();