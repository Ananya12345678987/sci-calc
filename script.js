const display = document.getElementById("display");
let current = "";
let previous = "";
let operator = "";

function appendDigit(digit) {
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
}

document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.operator));
});