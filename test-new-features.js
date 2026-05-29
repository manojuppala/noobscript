import { compile } from './src/index.js';

console.log('=== Testing New Features ===\n');

// Test boolean literals
console.log('--- Testing Boolean Literals ---');
const boolCode = `
isActive = true
isComplete = false
print isActive
print isComplete
`;

try {
  const result = compile(boolCode);
  console.log('✅ Boolean literals compile successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
} catch (error) {
  console.log('❌ Boolean literals failed:', error.message);
}

// Test null and undefined
console.log('\n--- Testing Null and Undefined ---');
const nullCode = `
value1 = null
value2 = undefined
print value1
print value2
`;

try {
  const result = compile(nullCode);
  console.log('✅ Null/undefined compile successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
} catch (error) {
  console.log('❌ Null/undefined failed:', error.message);
}

// Test object literals
console.log('\n--- Testing Object Literals ---');
const objCode = `
person = {
  name: "Alice",
  age: 25,
  active: true
}
print person
`;

try {
  const result = compile(objCode);
  console.log('✅ Object literals compile successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
} catch (error) {
  console.log('❌ Object literals failed:', error.message);
}

// Test object property access
console.log('\n--- Testing Object Property Access ---');
const objAccessCode = `
user = {
  name: "Bob",
  score: 95
}
print user.name
print user.score
`;

try {
  const result = compile(objAccessCode);
  console.log('✅ Object property access compiles successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
} catch (error) {
  console.log('❌ Object property access failed:', error.message);
}
