let isActive = true;
let isComplete = false;
console.log("Active:");
console.log(isActive);
console.log("Complete:");
console.log(isComplete);
if (isActive) {
  console.log("System is active");
}
if (isComplete === false) {
  console.log("Still in progress");
}
let value1 = null;
let value2 = undefined;
console.log("Null value:");
console.log(value1);
console.log("Undefined value:");
console.log(value2);
let hasPermission = true;
let isLoggedIn = true;
if (hasPermission && isLoggedIn) {
  console.log("Access granted");
}
let canEdit = false;
let canView = true;
if (canEdit || canView) {
  console.log("Can at least view");
}