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
  if (digit === "." && current.includes(".")) return;
  if (digit === "0" && current === "") return;
  current += digit;
  display.value = current;
}

document.querySelectorAll("[data-digit]").forEach((button) => {
  button.addEventListener("click", () => appendDigit(button.dataset.digit));
});

const priority = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };

function solvePending(level) {
  while (true) {
    if (previous === "") {
      const top = stack[stack.length - 1];
      if (!top || top.bracket || priority[top.operator] < level) return;
      stack.pop();
      previous = top.previous;
      operator = top.operator;
    }
    if (priority[operator] < level) return;

    calculate();
    if (current === "") {
      stack = [];
      return;
    }
  }
}

function chooseOperator(nextOperator) {
    if (current === "") return;

    solvePending(priority[nextOperator]);
  if (current === "") return;

  if (previous !== "") stack.push({ previous, operator, bracket: true });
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
  if (operator === "/") result = b === 0 ? "Error" : a / b;
  if (result !=="Error") result = Number(result.toPrecision(12));

  current = result === "Error" ? "Error" : result.toString();
  previous = "";
  operator = "";
  justCalculated = true;
  display.value = result;
}

document.getElementById("equals").addEventListener("click", calculate);

function clearAll() {
  current = "";
  previous = "";
  operator = "";
  justCalculated = false;
  display.value = "0";
}

document.getElementById("clear").addEventListener("click", clearAll);

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) return NaN;

  let total = 1;
  for (let i = 2; i <= n && total !== Infinity; i++) {
    total *= i;
  }
  return total;
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function applyFunction(name) {
     if (name === "pi" || name === "e") {
    current = String(name === "pi" ? Math.PI : Math.E); 
    display.value = current;
    justCalculated = true;
    return;
  }

  if (current === "") return;

    if (name === "sign") {
    current = current.startsWith("-") ? current.slice(1) : "-" + current;
    display.value = current;
    return;
  }

    if (name === "power") {
    chooseOperator("^");
    return;
  }

  const x = Number(current);
  let result;

  if (name === "square") result = x * x;
  if (name === "cube") result = x * x * x;
  if (name === "sqrt") result = Math.sqrt(x);
  if (name === "cbrt") result = Math.cbrt(x);
  if (name === "reciprocal") result = 1 / x;
  if (name === "reciprocal") result = 1 / x;   // already there
  if (name === "log") result = Math.log10(x);
  if (name === "ln") result = Math.log(x);
  if (name === "factorial") result = factorial(x);
  if (name === "sin") result = Number(Math.sin(toRadians(x)).toFixed(12));
  if (name === "cos") result = Number(Math.cos(toRadians(x)).toFixed(12));
  if (name === "tan") {
    result = Math.abs(x % 180) === 90 ? NaN : Number(Math.tan(toRadians(x)).toFixed(12));
  }
  if (name === "percent") result = x / 100;
  if (operator === "^") result = Number.isFinite(a ** b) ? a ** b : "Error";

  if (result === undefined) return;

    if (!Number.isFinite(result)) {
    current = "";
    display.value = "Error";
    justCalculated = true;
    return;
  }
  current = String(Number(result.toPrecision(12)));
  display.value = current;
  justCalculated = true;
}

document.querySelectorAll("[data-fn]").forEach((button) => {
  button.addEventListener("click", () => applyFunction(button.dataset.fn));
});

function deleteLast() {
  if (justCalculated) return;

  current = current.slice(0, -1);
  display.value = current || "0";
}

document.getElementById("delete").addEventListener("click", deleteLast);

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const key = event.key;

  if (/^[0-9.]$/.test(key)) appendDigit(key);
  if (["+", "-", "*", "/", "^"].includes(key)) chooseOperator(key);
    if (key === "Enter" || key === "=") {
    event.preventDefault();
    pressEquals();
  }
  if (key === "Backspace") deleteLast();
  if (key === "Escape") clearAll();
  if (key === "(") openBracket();
  if (key === ")") closeBracket();
});