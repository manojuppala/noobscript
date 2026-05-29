import { compile } from './src/index.js';

// Test hello world
const helloCode = `print "Hello World"`;

console.log('=== Testing Hello World ===');
const result1 = compile(helloCode);
console.log('Generated JS:');
console.log(result1.code);
console.log('\nRunning:');
eval(result1.code);

// Test variables
const varCode = `
name = "Alice"
age = 25
print name
print age
`;

console.log('\n\n=== Testing Variables ===');
const result2 = compile(varCode);
console.log('Generated JS:');
console.log(result2.code);
console.log('\nRunning:');
eval(result2.code);

// Test loops
const loopCode = `
repeat 3 times
  print "Hello"
end
`;

console.log('\n\n=== Testing Repeat Loop ===');
const result3 = compile(loopCode);
console.log('Generated JS:');
console.log(result3.code);
console.log('\nRunning:');
eval(result3.code);

// Test for loop
const forCode = `
for number from 1 to 5
  print number
end
`;

console.log('\n\n=== Testing For Loop ===');
const result4 = compile(forCode);
console.log('Generated JS:');
console.log(result4.code);
console.log('\nRunning:');
eval(result4.code);

// Test functions
const funcCode = `
function greet(name)
  print "Hello " + name
end

greet("World")
`;

console.log('\n\n=== Testing Functions ===');
const result5 = compile(funcCode);
console.log('Generated JS:');
console.log(result5.code);
console.log('\nRunning:');
eval(result5.code);

// Test conditionals
const ifCode = `
age = 20
if age > 18
  print "Adult"
otherwise
  print "Minor"
end
`;

console.log('\n\n=== Testing Conditionals ===');
const result6 = compile(ifCode);
console.log('Generated JS:');
console.log(result6.code);
console.log('\nRunning:');
eval(result6.code);
