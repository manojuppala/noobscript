console.log("Countdown using while loop:");
let count = 5;
while (count > 0) {
  console.log(count);
  let count = count - 1;
}
console.log("Liftoff!");
console.log("Finding first even number greater than 10:");
let number = 11;
while (number < 100) {
  if (number % 2 === 0) {
    console.log("Found:");
    console.log(number);
    break;
  }
  let number = number + 1;
}
console.log("Printing odd numbers from 1 to 10:");
let n = 0;
while (n < 10) {
  let n = n + 1;
  if (n % 2 === 0) {
    continue;
  }
  console.log(n);
}