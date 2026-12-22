const display = document.getElementById("display");
let current = "";

function appendDigit(digit) {
  current += digit;
  display.value = current;
}

document.querySelectorAll("[data-digit]").forEach((button) => {
  button.addEventListener("click", () => appendDigit(button.dataset.digit));
});
