import { Lexer } from './lexer/lexer.js';
import { Parser } from './parser/parser.js';
import { Generator } from './generator/generator.js';

/**
 * Compile NoobScript source code to JavaScript
 * @param {string} sourceCode - NoobScript source code
 * @param {Object} options - Compiler options
 * @returns {Object} Compilation result with generated code and AST
 */
export function compile(sourceCode, options = {}) {
  try {
    // Lexical analysis
    const lexer = new Lexer(sourceCode);
    const tokens = lexer.tokenize();

    if (options.tokens) {
      return { tokens };
    }

    // Syntax analysis
    const parser = new Parser(tokens);
    const ast = parser.parse();

    if (options.ast) {
      return { ast, tokens };
    }

    // Code generation
    const generator = new Generator(ast);
    const code = generator.generate();

    return {
      code,
      ast,
      tokens,
    };
  } catch (error) {
    // Enhance error messages for better debugging
    if (error.message) {
      throw new Error(`NoobScript compilation error: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Compile NoobScript file
 * @param {string} sourceCode - NoobScript source code
 * @returns {string} Generated JavaScript code
 */
export function compileToJS(sourceCode) {
  const result = compile(sourceCode);
  return result.code;
}

export { Lexer } from './lexer/lexer.js';
export { Parser } from './parser/parser.js';
export { Generator } from './generator/generator.js';
export { TokenType } from './lexer/token.js';
