function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  if (b === 0) {
    console.log("Error: Cannot divide by zero");
    return 0;
  } else {
    return a / b;
  }
}
console.log("Addition: 5 + 3 =");
console.log(add(5, 3));
console.log("Subtraction: 10 - 4 =");
console.log(subtract(10, 4));
console.log("Multiplication: 6 * 7 =");
console.log(multiply(6, 7));
console.log("Division: 20 / 4 =");
console.log(divide(20, 4));
console.log("Division by zero: 10 / 0 =");
console.log(divide(10, 0));