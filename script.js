const increaseButton = document.querySelector(".counter__button--increase");
const decreaseButton = document.querySelector(".counter__button--decrease");
const resetButton = document.querySelector(".counter__reset-button");
const counterValue = document.querySelector(".counter__value");

// Reset
resetButton.addEventListener("click", () => {
    counterValue.textContent = 0;
});

// Increase
function increase() {
    let value = +counterValue.textContent;
    counterValue.textContent = value + 1;
}

// Decrease
function decrease() {
    let value = +counterValue.textContent;
    if (value > 0) {
        counterValue.textContent = value - 1;
    }
}

// Button events
increaseButton.addEventListener("click", increase);
decreaseButton.addEventListener("click", decrease);

// ✅ Keyboard control
document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowUp") {
        increase();
    }

    if (e.key === "ArrowDown") {
        decrease();
    }

});