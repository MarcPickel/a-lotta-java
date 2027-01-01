const display = document.querySelector(".counter__display");
const decreaseButton = document.getElementById("decrease-btn");
const resetButton = document.getElementById("reset-btn");
const increaseButton = document.getElementById("increase-btn");

let count = 0;

function decrease() {
  count--;
  display.textContent = count;
}

function increase() {
  count++;
  display.textContent = count;
}

function reset() {
  count = 0;
  display.textContent = count;
}

decreaseButton.addEventListener("click", decrease);
increaseButton.addEventListener("click", increase);
resetButton.addEventListener("click", reset);
