const notyf = new Notyf({
  duration: 1500,
  position: { x: "right", y: "top" }
});

const keys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "z"];

let gameKeys = [];
let currentKeyIndex = 0;
let isGameActive = false;

const keyElement = document.getElementById("key");
const statusElement = document.getElementById("status");
const newGameBtn = document.getElementById("newGame");

function generateKeys() {
  return Array.from({ length: 10 }, () => {
    return keys[Math.floor(Math.random() * keys.length)];
  });
}

function startGame() {
  gameKeys = generateKeys();
  currentKeyIndex = 0;
  isGameActive = true;

  keyElement.textContent = gameKeys[currentKeyIndex].toUpperCase();
  statusElement.textContent = "Гра почалась. Натискай правильні клавіші.";
  notyf.success("Гра почалась");
}

function handleKeyDown(event) {
  if (!isGameActive) return;
  event.preventDefault();

  const pressedKey = event.key.toLowerCase();
  const correctKey = gameKeys[currentKeyIndex];

  if (pressedKey === correctKey) {
    currentKeyIndex++;

    if (currentKeyIndex === gameKeys.length) {
      notyf.success("Ти виграв 🎉");
      statusElement.textContent = "Гру завершено!";
      keyElement.textContent = "✔";
      isGameActive = false;
      return;
    }

    keyElement.textContent = gameKeys[currentKeyIndex].toUpperCase();
  } else {
    notyf.error(`Помилка! Потрібно: ${correctKey.toUpperCase()}`);
  }
}

function handleKeyPress(event) {}

newGameBtn.addEventListener("click", startGame);
window.addEventListener("keydown", handleKeyDown);
