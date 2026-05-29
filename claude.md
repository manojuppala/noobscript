# NoobScript - AI Assistant Reference

This document provides comprehensive information about NoobScript for AI assistants working with the codebase.

## Project Overview

**NoobScript** is a beginner-friendly programming language that compiles to JavaScript. The primary mission is:

> "Teach programming concepts, not syntax."

The language removes barriers like curly braces, semicolons, and complex punctuation, allowing beginners to focus on learning programming fundamentals.

## Architecture

### Compiler Pipeline

```
NoobScript Source (.noob)
    ↓
Lexer (tokenization)
    ↓
Parser (AST generation)
    ↓
Generator (JavaScript code generation)
    ↓
JavaScript Output (.js)
```

### Directory Structure

```
noobscript/
├── packages/
│   ├── compiler/          # Core compiler
│   │   └── src/
│   │       ├── lexer/     # Tokenization (token.js, lexer.js)
│   │       ├── parser/    # AST generation (parser.js)
│   │       └── generator/ # Code generation (generator.js)
│   └── cli/              # Command-line interface
│       └── bin/
│           └── noob.js    # CLI entry point
├── examples/             # Example .noob programs (16 files)
├── docs/                 # Documentation
├── test.js              # Core feature tests
└── test-*.js            # Additional test files
```

## Language Features

### Implemented & Working

**Core Features:**

- ✅ Variables (`name = "value"`)
- ✅ Constants (`constant PI = 3.14`)
- ✅ Print statements (`print "Hello"`)
- ✅ Comments (`# This is a comment`)
- ✅ Type annotations (optional: `name: text = "Alice"`)

**Data Types:**

- ✅ Numbers (integers and decimals)
- ✅ Strings (single or double quotes)
- ✅ Booleans (`true`, `false`)
- ✅ Null (`null`)
- ✅ Undefined (`undefined`)
- ✅ Arrays (`[1, 2, 3]`)
- ✅ Objects (`{key: value}`)

**Control Flow:**

- ✅ If/otherwise statements
- ✅ Match/case pattern matching
- ✅ Natural language conditions (`if age is greater than 18`)

**Loops:**

- ✅ Repeat loops (`repeat 5 times`)
- ✅ For-range loops (`for i from 1 to 10`)
- ✅ For-in loops (`for item in array`)
- ✅ While loops (`while condition`)
- ✅ Break statement
- ✅ Continue statement

**Functions:**

- ✅ Function declarations
- ✅ Parameters and return values
- ✅ Async functions (compiles correctly)
- ✅ Await expressions

**Object-Oriented:**

- ✅ Classes
- ✅ Methods
- ✅ Inheritance (`extends`)

**Advanced:**

- ✅ Try/catch exception handling
- ✅ Pattern matching (match/case)
- ✅ Object literals with nested structures
- ✅ Property access (dot notation)

### Not Implemented

- ⏳ Module system (export/import)
- ⏳ Interfaces
- ⏳ Generics
- ⏳ Decorators
- ⏳ Variable scope management (reassignment in nested scopes has issues)

## Code Examples

### Basic Syntax

```noobscript
# Variables and printing
name = "Alice"
age = 25
print name
print age

# Constants
constant PI = 3.14159

# Booleans and null
isActive = true
value = null
```

### Objects

```noobscript
person = {
  name: "Bob",
  age: 30,
  active: true
}

print person.name
```

### Conditionals

```noobscript
if age > 18
  print "Adult"
otherwise
  print "Minor"
end

# Natural language
if score is greater than 90
  print "Excellent"
end
```

### Loops

```noobscript
# Repeat
repeat 5 times
  print i
end

# Range
for num from 1 to 10
  print num
end

# Collection
for item in items
  print item
end

# While
while count > 0
  print count
  count = count - 1
end

# Break and continue
for i from 1 to 10
  if i == 5
    break
  end
  print i
end
```

### Functions

```noobscript
function greet(name)
  print "Hello " + name
end

function add(a, b)
  return a + b
end

result = add(5, 3)
```

### Classes

```noobscript
class Animal
  function speak()
    print "Sound"
  end
end

class Dog extends Animal
  function speak()
    print "Woof"
  end
end
```

## Compiler Components

### Lexer (`packages/compiler/src/lexer/`)

**Purpose:** Tokenizes NoobScript source code into tokens.

**Key Files:**

- `token.js` - Token types and keyword mappings
- `lexer.js` - Lexer class that processes source code

**Token Types:**

- Literals: STRING, NUMBER, IDENTIFIER, TRUE, FALSE, NULL, UNDEFINED
- Keywords: PRINT, IF, OTHERWISE, END, FOR, WHILE, FUNCTION, CLASS, etc.
- Operators: PLUS, MINUS, MULTIPLY, DIVIDE, ASSIGN, GREATER, LESS, etc.
- Delimiters: LPAREN, RPAREN, LBRACKET, RBRACKET, LBRACE, RBRACE, etc.

**Key Methods:**

- `tokenize()` - Main entry point
- `nextToken()` - Get next token
- `readString()`, `readNumber()`, `readIdentifier()`, `readOperator()`

### Parser (`packages/compiler/src/parser/parser.js`)

**Purpose:** Converts tokens into an Abstract Syntax Tree (AST).

**Parser Type:** Recursive Descent Parser with precedence climbing for expressions.

**Key Methods:**

- `parse()` - Main entry, returns Program node
- `parseStatement()` - Parse various statement types
- `parseExpression()` - Expression parsing with precedence
- `parseVariableDeclaration()`, `parseFunctionDeclaration()`, etc.

**AST Node Types:**

- Program
- VariableDeclaration
- FunctionDeclaration
- ClassDeclaration
- IfStatement
- LoopStatement
- ReturnStatement
- TryStatement
- MatchStatement
- ExpressionStatement
- BinaryExpression, UnaryExpression, CallExpression, etc.

**Each node includes:**

- `type` - Node type identifier
- `start`, `end` - Character positions
- `line`, `column` - Line and column numbers

### Generator (`packages/compiler/src/generator/generator.js`)

**Purpose:** Converts AST to JavaScript code.

**Key Methods:**

- `generate()` - Main entry point
- `generateStatement()` - Generate JS for statements
- `generateExpression()` - Generate JS for expressions
- `generateLoopStatement()`, `generateIfStatement()`, etc.

**Features:**

- Proper indentation
- Clean, readable output
- Direct AST to JavaScript (no intermediate IR)

## CLI Tool (`packages/cli/bin/noob.js`)

**Commands:**

- `noob build <file>` - Compile .noob to .js
- `noob run <file>` - Compile and execute
- `noob help` - Show help

**Usage:**

```bash
node packages/cli/bin/noob.js build hello.noob
node packages/cli/bin/noob.js run hello.noob
```

## Testing

**Test Files:**

- `test.js` - Core features test
- `test-advanced.js` - Advanced features (async, try/catch, match)
- `test-new-features.js` - New features (objects, booleans, null)

**Run Tests:**

```bash
node test.js
node test-advanced.js
node test-new-features.js
```

## Known Limitations

1. **Variable Reassignment in Nested Scopes:**
   - Reassigning variables inside loops/blocks creates new variables
   - Example: `count = count - 1` inside a while loop will fail
   - Workaround: Currently requires careful variable management

2. **No Type Checking:**
   - Type annotations are parsed but not enforced
   - Runtime errors possible from type mismatches

3. **Limited Error Messages:**
   - Basic error reporting
   - No helpful suggestions yet
   - No "did you mean?" functionality

4. **No Source Maps:**
   - Debugging shows compiled JavaScript, not original NoobScript

## Adding New Features

### Adding a New Keyword

1. **Add token type** in `packages/compiler/src/lexer/token.js`:

```javascript
export const TokenType = {
  // ... existing tokens
  MYNEWKEYWORD: "MYNEWKEYWORD",
};
```

2. **Add to keyword map**:

```javascript
export const KEYWORDS = new Map([
  // ... existing keywords
  ["mynewkeyword", TokenType.MYNEWKEYWORD],
]);
```

3. **Add parser support** in `packages/compiler/src/parser/parser.js`:

```javascript
case TokenType.MYNEWKEYWORD:
  return this.parseMyNewFeature();
```

4. **Add generator support** in `packages/compiler/src/generator/generator.js`:

```javascript
case 'MyNewFeature':
  return this.generateMyNewFeature(node);
```

### Adding a New Operator

1. Add token type (if needed)
2. Update `readOperator()` in lexer
3. Add precedence level in parser
4. Add to expression generation in generator

## Debugging Tips

1. **Check Token Output:**

```javascript
import { compile } from "./packages/compiler/src/index.js";
const result = compile(sourceCode, { tokens: true });
console.log(result.tokens);
```

2. **Check AST:**

```javascript
const result = compile(sourceCode, { ast: true });
console.log(JSON.stringify(result.ast, null, 2));
```

3. **Check Generated JavaScript:**

```javascript
const result = compile(sourceCode);
console.log(result.code);
```

## Compilation Examples

**NoobScript:**

```noobscript
name = "Alice"
if age > 18
  print name
end
```

**Compiles to:**

```javascript
let name = "Alice";
if (age > 18) {
  console.log(name);
}
```

**NoobScript:**

```noobscript
for i from 1 to 5
  print i
end
```

**Compiles to:**

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

## Best Practices for AI Assistants

1. **Preserve Simplicity:** Keep syntax beginner-friendly
2. **Test Thoroughly:** Run all test files after changes
3. **Update Examples:** Add examples for new features
4. **Update Documentation:** Keep README and docs in sync
5. **Maintain Compatibility:** Don't break existing code
6. **Follow Patterns:** Use existing code patterns for consistency

## Quick Reference

**File Extensions:** `.noob`

**Case Sensitivity:** Keywords are case-insensitive, identifiers are case-sensitive

**Comments:** `# single-line only`

**String Quotes:** Both `"` and `'` supported

**Indentation:** Optional, recommended for readability

**Statement Terminators:** Newlines (no semicolons)

**Block Delimiters:** `end` keyword (no curly braces)

## Example Files

All examples in `examples/` directory:

- `hello.noob` - Hello World
- `variables.noob` - Variables and constants
- `loops.noob` - All loop types
- `functions.noob` - Function examples
- `conditionals.noob` - If/else examples
- `arrays.noob` - Array operations
- `objects.noob` - Object literals
- `booleans.noob` - Boolean and null values
- `classes.noob` - OOP examples
- `calculator.noob` - Practical example
- `fizzbuzz.noob` - Classic challenge
- `match.noob` - Pattern matching
- `types.noob` - Type annotations
- `while-loop.noob` - While loops
- `break-continue.noob` - Loop control
- `complete-showcase.noob` - All features demo

## Project Goals

**Primary:** Make programming accessible to absolute beginners
**Secondary:** Provide path to learning JavaScript
**Philosophy:** Concepts over syntax, clarity over brevity

## Success Metrics

✅ Beginners can write programs without syntax errors
✅ All fundamental programming concepts teachable
✅ Compiles to clean, readable JavaScript
✅ Extensive documentation and examples
✅ Gentle learning curve with progressive complexity

---

_Last updated: 2024_
_Language: JavaScript (ES6+)_
_License: MIT_
