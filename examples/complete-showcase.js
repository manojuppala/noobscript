console.log("=== NoobScript Complete Feature Showcase ===");
console.log("");
console.log("1. Variables and Literals:");
let name = "NoobScript";
let version = 2;
const PI = 3.14159;
let isActive = true;
let value = null;
console.log(name);
console.log(version);
console.log(PI);
console.log(isActive);
console.log(value);
console.log("");
console.log("2. Objects:");
let person = { name: "Alice", age: 25, active: true };
console.log(person);
console.log(person.name);
console.log("");
console.log("3. Arrays:");
let colors = ["red", "green", "blue"];
console.log(colors);
console.log(colors[0]);
console.log("");
console.log("4. Conditionals:");
let score = 85;
if (score >= 90) {
  console.log("Grade: A");
} else {
  if (score >= 80) {
    console.log("Grade: B");
  } else {
    console.log("Grade: C");
  }
}
console.log("");
console.log("5. For Loops:");
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
console.log("");
console.log("6. For-in Loops:");
for (const color of colors) {
  console.log(color);
}
console.log("");
console.log("7. Repeat Loops:");
for (let i = 0; i < 3; i++) {
  console.log(i);
}
console.log("");
console.log("8. Break Statement:");
for (let n = 1; n <= 10; n++) {
  if (n === 5) {
    break;
  }
  console.log(n);
}
console.log("");
console.log("9. Continue Statement:");
for (let num = 1; num <= 5; num++) {
  if (num === 3) {
    continue;
  }
  console.log(num);
}
console.log("");
console.log("10. Functions:");
function greet(name) {
  return "Hello, " + name;
}
let message = greet("World");
console.log(message);
console.log("");
console.log("11. Match/Case:");
let status = "success";
switch (status) {
  case "loading":
    console.log("Loading...");
    break;
  case "success":
    console.log("Success!");
    break;
  default:
    console.log("Unknown");
    break;
}
console.log("");
console.log("12. Classes:");
class Animal {
  speak() {
    console.log("Generic sound");
  }
}
class Dog extends Animal {
  speak() {
    console.log("Woof!");
  }
}
console.log("");
console.log("13. Type Annotations:");
let username = "alice";
let age = 30;
console.log(username);
console.log(age);
console.log("");
console.log("14. Booleans and Null:");
let enabled = true;
let disabled = false;
let empty = null;
let notSet = undefined;
console.log(enabled);
console.log(disabled);
console.log(empty);
console.log(notSet);
console.log("");
console.log("15. Async Functions - Compiles Successfully");
async function fetchData() {
  let data = await getData();
  return data;
}
console.log("");
console.log("=== All Features Demonstrated! ===");
console.log("Total Features: 15+");