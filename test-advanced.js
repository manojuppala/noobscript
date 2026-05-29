import { compile } from './src/index.js';

console.log('=== Testing Advanced Features ===\n');

// Test async/await
console.log('--- Testing Async/Await ---');
const asyncCode = `
async function getData()
  result = await fetchData()
  return result
end
`;

try {
  const result = compile(asyncCode);
  console.log('✅ Async/await compiles successfully');
  console.log('Generated JS:');
  console.log(result.code);
} catch (error) {
  console.log('❌ Async/await failed:', error.message);
}

// Test try/catch
console.log('\n--- Testing Try/Catch ---');
const tryCatchCode = `
try
  riskyFunction()
catch error
  print error
end
`;

try {
  const result = compile(tryCatchCode);
  console.log('✅ Try/catch compiles successfully');
  console.log('Generated JS:');
  console.log(result.code);
} catch (error) {
  console.log('❌ Try/catch failed:', error.message);
}

// Test match/case
console.log('\n--- Testing Match/Case ---');
const matchCode = `
status = "success"

match status
  case "loading"
    print "Loading..."
  case "success"
    print "Done!"
  case "error"
    print "Failed!"
  default
    print "Unknown status"
end
`;

try {
  const result = compile(matchCode);
  console.log('✅ Match/case compiles successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
} catch (error) {
  console.log('❌ Match/case failed:', error.message);
}

// Test type annotations
console.log('\n--- Testing Type Annotations ---');
const typeCode = `
name: text = "Alice"
age: number = 25
`;

try {
  const result = compile(typeCode);
  console.log('✅ Type annotations compile successfully');
  console.log('Generated JS:');
  console.log(result.code);
  console.log('\nRunning:');
  eval(result.code);
  console.log('name:', name);
  console.log('age:', age);
} catch (error) {
  console.log('❌ Type annotations failed:', error.message);
}
