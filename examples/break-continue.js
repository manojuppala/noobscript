console.log("Using break to exit loop early:");
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log("Breaking at 5");
    break;
  }
  console.log(i);
}
console.log("");
console.log("Using continue to skip even numbers:");
for (let num = 1; num <= 10; num++) {
  if (num % 2 === 0) {
    continue;
  }
  console.log(num);
}
console.log("");
console.log("Finding first multiple of 7 greater than 20:");
for (let n = 21; n <= 100; n++) {
  if (n % 7 === 0) {
    console.log("Found:");
    console.log(n);
    break;
  }
}