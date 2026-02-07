const getNumbers = () => {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  return { a, b };
};

const add = () => {
  const { a, b } = getNumbers();
  document.getElementById("result").textContent = "Result: " + (a + b);
};

const subtract = () => {
  const { a, b } = getNumbers();
  document.getElementById("result").textContent = "Result: " + (a - b);
};

const multiply = () => {
  const { a, b } = getNumbers();
  document.getElementById("result").textContent = "Result: " + (a * b);
};

const divide = () => {
  const { a, b } = getNumbers();
  document.getElementById("result").textContent =
    b === 0 ? "Cannot divide by zero" : "Result: " + (a / b);
};


