let status = "success";
console.log("Checking status with match:");
switch (status) {
  case "loading":
    console.log("Loading...");
    break;
  case "success":
    console.log("Done!");
    break;
  case "error":
    console.log("Failed!");
    break;
  default:
    console.log("Unknown status");
    break;
}
let grade = 85;
console.log("Determining letter grade:");
switch (grade) {
  case 90:
    console.log("A");
    break;
  case 80:
    console.log("B");
    break;
  case 70:
    console.log("C");
    break;
  default:
    console.log("Other grade");
    break;
}