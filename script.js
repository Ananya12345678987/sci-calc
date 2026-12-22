const display = document.getElementById("display");
let current = "";
let previous = "";
let operator = "";
let justCalculated = false;

function appendDigit(digit) {
   if (justCalculated) {
    current = "";
    justCalculated = false;
  }
  current += digit;
  display.value = current;
}

document.querySelectorAll("[data-digit]").forEach((button) => {
  button.addEventListener("click", () => appendDigit(button.dataset.digit));
});

function chooseOperator(nextOperator) {
  if (current === "") return;

  previous = current;
  current = "";
  operator = nextOperator;
  justCalculated = false;
}

document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.operator));
});

function calculate() {
  if (previous === "" || current === "") return;

  const a = Number(previous);
  const b = Number(current);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = a / b;

  current = String(result);
  previous = "";
  operator = "";
  justCalculated = true;
  display.value = current;
}

document.getElementById("equals").addEventListener("click", calculate);