console.log("=== NoobScript Feature Showcase ===");
console.log("");
console.log("1. Variables and Constants:");
let name = "NoobScript";
let version = 1;
const AUTHOR = "Community";
console.log("Language: " + name);
console.log(version);
console.log("By: " + AUTHOR);
console.log("");
console.log("2. Type Annotations:");
let greeting = "Hello, World!";
let count = 42;
console.log(greeting);
console.log(count);
console.log("");
console.log("3. Arrays:");
let numbers = [1, 2, 3, 4, 5];
console.log("First number:");
console.log(numbers[0]);
console.log("Third number:");
console.log(numbers[2]);
console.log("");
console.log("4. Conditionals:");
let age = 25;
if (age > 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
console.log("");
console.log("5. Repeat Loop:");
for (let i = 0; i < 3; i++) {
  console.log(i);
}
console.log("");
console.log("6. Range Loop:");
for (let num = 1; num <= 3; num++) {
  console.log(num);
}
console.log("");
console.log("7. Collection Loop:");
let colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}
console.log("");
console.log("8. Functions:");
function square(n) {
  return n * n;
}
let result = square(5);
console.log("5 squared =");
console.log(result);
console.log("");
console.log("9. Multiple Parameters:");
function add(a, b) {
  return a + b;
}
let sum = add(10, 15);
console.log("10 + 15 =");
console.log(sum);
console.log("");
console.log("10. Pattern Matching:");
let status = "success";
switch (status) {
  case "loading":
    console.log("Please wait...");
    break;
  case "success":
    console.log("Operation completed!");
    break;
  case "error":
    console.log("Something went wrong");
    break;
  default:
    console.log("Unknown status");
    break;
}
console.log("");
console.log("11. Math Operations:");
let x = 10;
let y = 3;
console.log("10 + 3 =");
console.log(x + y);
console.log("10 - 3 =");
console.log(x - y);
console.log("10 * 3 =");
console.log(x * y);
console.log("");
console.log("12. Comparisons:");
let a = 10;
let b = 20;
if (a < b) {
  console.log("10 is less than 20");
}
if (b > a) {
  console.log("20 is greater than 10");
}
console.log("");
console.log("13. Natural Language:");
let score = 95;
if (score > 90) {
  console.log("Excellent score!");
}
console.log("");
console.log("=== All Features Working! ===");