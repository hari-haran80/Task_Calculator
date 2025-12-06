const display = document.getElementById("current-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const clearBtn = document.querySelector("[data-action='clear']");
const deleteBtn = document.querySelector("[data-action='delete']");
const equalsBtn = document.querySelector("[data-action='equals']");

let expression = "";
let currentNumber = "";
let currentOperation = "";

numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let num = btn.getAttribute("data-number");
    console.log(num);
    if (num === "." && currentNumber.includes(".")) return;

    currentNumber += num;
    expression += num;

    display.textContent = expression;
  });
});

operationButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentNumber === "") return;

    let op = btn.getAttribute("data-operation");

    currentOperation = op;
    expression += op;
    currentNumber = "";

    display.textContent = expression;
  });
});

equalsBtn.addEventListener("click", () => {
  if (expression === "") return;
  //   console.log(expression);
  let result = eval(expression);
  console.log(result);
  display.textContent = result;
  //   console.log(display.textContent);
  expression = result.toString();
  currentNumber = expression;
});

clearBtn.addEventListener("click", () => {
  expression = "";
  currentNumber = "";
  display.textContent = "0";
});

deleteBtn.addEventListener("click", () => {
  expression = expression.slice(0, -1);
  currentNumber = currentNumber.slice(0, -1);
  //   console.log(currentNumber);

  if (expression === "") {
    display.textContent = "0";
  } else {
    display.textContent = expression;
  }
});
