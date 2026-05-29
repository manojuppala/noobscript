import { TokenType } from '../lexer/token.js';

/**
 * Parser class - converts tokens to AST
 */
export class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.position = 0;
  }

  /**
   * Parse tokens into an AST
   * @returns {Object} Program node
   */
  parse() {
    const body = [];

    while (!this.isAtEnd()) {
      this.skipNewlines();
      if (!this.isAtEnd()) {
        const stmt = this.parseStatement();
        if (stmt) {
          body.push(stmt);
        }
      }
    }

    return {
      type: 'Program',
      body,
      start: 0,
      end: this.tokens[this.tokens.length - 1]?.end || 0,
      line: 1,
      column: 1,
    };
  }

  parseStatement() {
    this.skipNewlines();

    const token = this.peek();

    switch (token.type) {
      case TokenType.CONSTANT:
        return this.parseVariableDeclaration(true);
      case TokenType.IDENTIFIER:
        // Check if it's an assignment or type annotation
        const nextToken = this.peekNext()?.type;
        if (nextToken === TokenType.ASSIGN || nextToken === TokenType.COLON) {
          return this.parseVariableDeclaration(false);
        }
        return this.parseExpressionStatement();
      case TokenType.FUNCTION:
      case TokenType.CREATE:
        return this.parseFunctionDeclaration(false);
      case TokenType.ASYNC:
        return this.parseFunctionDeclaration(true);
      case TokenType.CLASS:
        return this.parseClassDeclaration();
      case TokenType.IF:
        return this.parseIfStatement();
      case TokenType.REPEAT:
      case TokenType.FOR:
      case TokenType.WHILE:
        return this.parseLoopStatement();
      case TokenType.RETURN:
        return this.parseReturnStatement();
      case TokenType.BREAK:
        return this.parseBreakStatement();
      case TokenType.CONTINUE:
        return this.parseContinueStatement();
      case TokenType.TRY:
        return this.parseTryStatement();
      case TokenType.MATCH:
        return this.parseMatchStatement();
      case TokenType.PRINT:
        return this.parsePrintStatement();
      case TokenType.INPUT:
        return this.parseInputStatement();
      default:
        return this.parseExpressionStatement();
    }
  }

  parseInputStatement() {
    const start = this.peek();
    this.consume(TokenType.INPUT);

    const prompt = this.parseExpression();

    return {
      type: 'InputStatement',
      prompt,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseVariableDeclaration(constant) {
    const start = this.peek();

    if (constant) {
      this.consume(TokenType.CONSTANT);
    }

    const name = this.consume(TokenType.IDENTIFIER).value;

    let typeAnnotation;
    if (this.match(TokenType.COLON)) {
      const typeToken = this.consume(TokenType.IDENTIFIER);
      typeAnnotation = { type: typeToken.value };
    }

    this.consume(TokenType.ASSIGN);
    const value = this.parseExpression();

    return {
      type: 'VariableDeclaration',
      name,
      value,
      constant,
      typeAnnotation,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseFunctionDeclaration(isAsync) {
    const start = this.peek();

    if (isAsync) {
      this.consume(TokenType.ASYNC);
    }

    if (this.match(TokenType.CREATE)) {
      // "create function" syntax
    }
    this.consume(TokenType.FUNCTION);

    const name = this.consume(TokenType.IDENTIFIER).value;

    this.consume(TokenType.LPAREN);
    const parameters = this.parseParameterList();
    this.consume(TokenType.RPAREN);

    this.skipNewlines();
    const body = this.parseBlock();
    this.consume(TokenType.END);

    return {
      type: 'FunctionDeclaration',
      name,
      parameters,
      body,
      async: isAsync,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseParameterList() {
    const parameters = [];

    if (this.peek().type !== TokenType.RPAREN) {
      do {
        const name = this.consume(TokenType.IDENTIFIER).value;
        let typeAnnotation;
        if (this.match(TokenType.COLON)) {
          const typeToken = this.consume(TokenType.IDENTIFIER);
          typeAnnotation = { type: typeToken.value };
        }
        parameters.push({ name, typeAnnotation });
      } while (this.match(TokenType.COMMA));
    }

    return parameters;
  }

  parseClassDeclaration() {
    const start = this.peek();
    this.consume(TokenType.CLASS);
    const name = this.consume(TokenType.IDENTIFIER).value;

    let superClass;
    if (this.match(TokenType.EXTENDS)) {
      superClass = this.consume(TokenType.IDENTIFIER).value;
    }

    this.skipNewlines();
    const methods = [];

    while (!this.check(TokenType.END) && !this.isAtEnd()) {
      this.skipNewlines();
      if (this.check(TokenType.FUNCTION) || this.check(TokenType.ASYNC)) {
        methods.push(this.parseFunctionDeclaration(this.peek().type === TokenType.ASYNC));
      } else {
        break;
      }
    }

    this.consume(TokenType.END);

    return {
      type: 'ClassDeclaration',
      name,
      superClass,
      methods,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseIfStatement() {
    const start = this.peek();
    this.consume(TokenType.IF);

    const condition = this.parseCondition();
    this.skipNewlines();

    const consequent = this.parseBlock();

    let alternate = null;

    // Handle elseif chains - convert to nested if statements
    while (this.match(TokenType.ELSEIF)) {
      const elseifStart = this.previous();
      const elseifCondition = this.parseCondition();
      this.skipNewlines();
      const elseifBody = this.parseBlock();

      // Create a new if statement for the elseif
      const elseifNode = {
        type: 'IfStatement',
        condition: elseifCondition,
        consequent: elseifBody,
        alternate: null,
        start: elseifStart.start,
        end: this.previous().end,
        line: elseifStart.line,
        column: elseifStart.column,
      };

      // If alternate is already set, it's part of a chain
      if (alternate === null) {
        alternate = [elseifNode];
      } else {
        // Find the last node in the chain and set its alternate
        let current = alternate;
        while (Array.isArray(current) && current.length > 0 && current[0].alternate) {
          current = current[0].alternate;
        }
        if (Array.isArray(current) && current.length > 0) {
          current[0].alternate = [elseifNode];
        }
      }
    }

    // Handle final otherwise
    if (this.match(TokenType.OTHERWISE)) {
      this.skipNewlines();
      const otherwiseBody = this.parseBlock();

      if (alternate === null) {
        alternate = otherwiseBody;
      } else {
        // Find the last node in the chain and set its alternate
        let current = alternate;
        while (Array.isArray(current) && current.length > 0 && current[0].alternate) {
          current = current[0].alternate;
        }
        if (Array.isArray(current) && current.length > 0) {
          current[0].alternate = otherwiseBody;
        }
      }
    }

    this.consume(TokenType.END);

    return {
      type: 'IfStatement',
      condition,
      consequent,
      alternate,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseBreakStatement() {
    const start = this.peek();
    this.consume(TokenType.BREAK);

    return {
      type: 'BreakStatement',
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseContinueStatement() {
    const start = this.peek();
    this.consume(TokenType.CONTINUE);

    return {
      type: 'ContinueStatement',
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseLoopStatement() {
    const start = this.peek();

    if (this.match(TokenType.WHILE)) {
      // while condition
      const condition = this.parseCondition();
      this.skipNewlines();
      const body = this.parseBlock();
      this.consume(TokenType.END);

      return {
        type: 'LoopStatement',
        loopType: 'while',
        condition,
        body,
        start: start.start,
        end: this.previous().end,
        line: start.line,
        column: start.column,
      };
    } else if (this.match(TokenType.REPEAT)) {
      // repeat N times
      const times = this.parseExpression();
      this.consume(TokenType.TIMES);
      this.skipNewlines();
      const body = this.parseBlock();
      this.consume(TokenType.END);

      return {
        type: 'LoopStatement',
        loopType: 'repeat',
        times,
        body,
        start: start.start,
        end: this.previous().end,
        line: start.line,
        column: start.column,
      };
    } else if (this.match(TokenType.FOR)) {
      const variable = this.consume(TokenType.IDENTIFIER).value;

      if (this.match(TokenType.FROM)) {
        // for x from a to b
        const startExpr = this.parseExpression();
        this.consume(TokenType.TO);
        const endExpr = this.parseExpression();
        this.skipNewlines();
        const body = this.parseBlock();
        this.consume(TokenType.END);

        return {
          type: 'LoopStatement',
          loopType: 'for-range',
          variable,
          startValue: startExpr,
          endValue: endExpr,
          body,
          start: start.start,
          end: this.previous().end,
          line: start.line,
          column: start.column,
        };
      } else if (this.match(TokenType.IN)) {
        // for item in collection
        const collection = this.parseExpression();
        this.skipNewlines();
        const body = this.parseBlock();
        this.consume(TokenType.END);

        return {
          type: 'LoopStatement',
          loopType: 'for-in',
          variable,
          collection,
          body,
          start: start.start,
          end: this.previous().end,
          line: start.line,
          column: start.column,
        };
      }
    }

    throw new Error(`Unexpected loop syntax at line ${start.line}`);
  }

  parseReturnStatement() {
    const start = this.peek();
    this.consume(TokenType.RETURN);

    let value = null;
    if (!this.check(TokenType.NEWLINE) && !this.check(TokenType.END) && !this.isAtEnd()) {
      value = this.parseExpression();
    }

    return {
      type: 'ReturnStatement',
      value,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseTryStatement() {
    const start = this.peek();
    this.consume(TokenType.TRY);
    this.skipNewlines();

    const tryBlock = this.parseBlock();

    this.consume(TokenType.CATCH);
    const catchVariable = this.consume(TokenType.IDENTIFIER).value;
    this.skipNewlines();

    const catchBlock = this.parseBlock();

    this.consume(TokenType.END);

    return {
      type: 'TryStatement',
      tryBlock,
      catchVariable,
      catchBlock,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseMatchStatement() {
    const start = this.peek();
    this.consume(TokenType.MATCH);

    const expression = this.parseExpression();
    this.skipNewlines();

    const cases = [];
    let defaultCase = null;

    while (!this.check(TokenType.END) && !this.isAtEnd()) {
      this.skipNewlines();

      if (this.match(TokenType.CASE)) {
        const value = this.parseExpression();
        this.skipNewlines();
        const body = [];

        while (!this.check(TokenType.CASE) && !this.check(TokenType.DEFAULT) && !this.check(TokenType.END)) {
          this.skipNewlines();
          if (!this.check(TokenType.CASE) && !this.check(TokenType.DEFAULT) && !this.check(TokenType.END)) {
            body.push(this.parseStatement());
          }
        }

        cases.push({ value, body });
      } else if (this.match(TokenType.DEFAULT)) {
        this.skipNewlines();
        defaultCase = [];

        while (!this.check(TokenType.END) && !this.isAtEnd()) {
          this.skipNewlines();
          if (!this.check(TokenType.END)) {
            defaultCase.push(this.parseStatement());
          } else {
            break;
          }
        }
        break;
      } else {
        break;
      }
    }

    this.consume(TokenType.END);

    return {
      type: 'MatchStatement',
      expression,
      cases,
      defaultCase,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parsePrintStatement() {
    const start = this.peek();
    this.consume(TokenType.PRINT);

    const argument = this.parseExpression();

    return {
      type: 'ExpressionStatement',
      expression: {
        type: 'CallExpression',
        callee: {
          type: 'MemberExpression',
          object: { type: 'Identifier', name: 'console' },
          property: { type: 'Identifier', name: 'log' },
          computed: false,
        },
        arguments: [argument],
        start: start.start,
        end: this.previous().end,
        line: start.line,
        column: start.column,
      },
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseExpressionStatement() {
    const start = this.peek();
    const expression = this.parseExpression();

    return {
      type: 'ExpressionStatement',
      expression,
      start: start.start,
      end: this.previous().end,
      line: start.line,
      column: start.column,
    };
  }

  parseBlock() {
    const statements = [];

    while (!this.check(TokenType.END) &&
           !this.check(TokenType.OTHERWISE) &&
           !this.check(TokenType.ELSEIF) &&
           !this.check(TokenType.CATCH) &&
           !this.check(TokenType.CASE) &&
           !this.check(TokenType.DEFAULT) &&
           !this.isAtEnd()) {
      this.skipNewlines();
      if (!this.check(TokenType.END) &&
          !this.check(TokenType.OTHERWISE) &&
          !this.check(TokenType.ELSEIF) &&
          !this.check(TokenType.CATCH)) {
        statements.push(this.parseStatement());
      }
    }

    return statements;
  }

  parseExpression() {
    return this.parseLogicalOr();
  }

  parseCondition() {
    // Handle "is greater than", "is less than", etc.
    let left = this.parsePrimary();

    if (this.match(TokenType.IS)) {
      if (this.match(TokenType.GREATER)) {
        this.match(TokenType.THAN); // optional
        const right = this.parsePrimary();
        return this.makeBinaryExpression('>', left, right);
      } else if (this.match(TokenType.LESS)) {
        this.match(TokenType.THAN); // optional
        const right = this.parsePrimary();
        return this.makeBinaryExpression('<', left, right);
      } else {
        // "is" for equality
        const right = this.parsePrimary();
        return this.makeBinaryExpression('===', left, right);
      }
    }

    // Fall back to regular expression
    this.position--;
    return this.parseExpression();
  }

  parseLogicalOr() {
    let left = this.parseLogicalAnd();

    while (this.match(TokenType.OR)) {
      const right = this.parseLogicalAnd();
      left = this.makeBinaryExpression('||', left, right);
    }

    return left;
  }

  parseLogicalAnd() {
    let left = this.parseEquality();

    while (this.match(TokenType.AND)) {
      const right = this.parseEquality();
      left = this.makeBinaryExpression('&&', left, right);
    }

    return left;
  }

  parseEquality() {
    let left = this.parseComparison();

    while (true) {
      if (this.match(TokenType.EQUALS)) {
        const right = this.parseComparison();
        left = this.makeBinaryExpression('===', left, right);
      } else if (this.match(TokenType.NOT_EQUAL)) {
        const right = this.parseComparison();
        left = this.makeBinaryExpression('!==', left, right);
      } else {
        break;
      }
    }

    return left;
  }

  parseComparison() {
    let left = this.parseAdditive();

    while (true) {
      if (this.match(TokenType.GREATER)) {
        this.match(TokenType.THAN); // optional "than"
        const right = this.parseAdditive();
        left = this.makeBinaryExpression('>', left, right);
      } else if (this.match(TokenType.LESS)) {
        this.match(TokenType.THAN); // optional "than"
        const right = this.parseAdditive();
        left = this.makeBinaryExpression('<', left, right);
      } else if (this.match(TokenType.GREATER_EQUAL)) {
        const right = this.parseAdditive();
        left = this.makeBinaryExpression('>=', left, right);
      } else if (this.match(TokenType.LESS_EQUAL)) {
        const right = this.parseAdditive();
        left = this.makeBinaryExpression('<=', left, right);
      } else {
        break;
      }
    }

    return left;
  }

  parseAdditive() {
    let left = this.parseMultiplicative();

    while (true) {
      if (this.match(TokenType.PLUS)) {
        const right = this.parseMultiplicative();
        left = this.makeBinaryExpression('+', left, right);
      } else if (this.match(TokenType.MINUS)) {
        const right = this.parseMultiplicative();
        left = this.makeBinaryExpression('-', left, right);
      } else {
        break;
      }
    }

    return left;
  }

  parseMultiplicative() {
    let left = this.parsePower();

    while (true) {
      if (this.match(TokenType.MULTIPLY)) {
        const right = this.parsePower();
        left = this.makeBinaryExpression('*', left, right);
      } else if (this.match(TokenType.DIVIDE)) {
        const right = this.parsePower();
        left = this.makeBinaryExpression('/', left, right);
      } else if (this.match(TokenType.MODULO)) {
        const right = this.parsePower();
        left = this.makeBinaryExpression('%', left, right);
      } else {
        break;
      }
    }

    return left;
  }

  parsePower() {
    let left = this.parseUnary();

    while (this.match(TokenType.POWER)) {
      const right = this.parseUnary();
      left = this.makeBinaryExpression('**', left, right);
    }

    return left;
  }

  parseUnary() {
    if (this.match(TokenType.NOT)) {
      const argument = this.parseUnary();
      return {
        type: 'UnaryExpression',
        operator: '!',
        argument,
        start: this.previous().start,
        end: argument.end,
        line: this.previous().line,
        column: this.previous().column,
      };
    }

    if (this.match(TokenType.MINUS)) {
      const argument = this.parseUnary();
      return {
        type: 'UnaryExpression',
        operator: '-',
        argument,
        start: this.previous().start,
        end: argument.end,
        line: this.previous().line,
        column: this.previous().column,
      };
    }

    return this.parsePostfix();
  }

  parsePostfix() {
    let expr = this.parsePrimary();

    while (true) {
      if (this.match(TokenType.LPAREN)) {
        // Function call
        const args = this.parseArgumentList();
        this.consume(TokenType.RPAREN);
        expr = {
          type: 'CallExpression',
          callee: expr,
          arguments: args,
          start: expr.start,
          end: this.previous().end,
          line: expr.line,
          column: expr.column,
        };
      } else if (this.match(TokenType.LBRACKET)) {
        // Array/object member access
        const property = this.parseExpression();
        this.consume(TokenType.RBRACKET);
        expr = {
          type: 'MemberExpression',
          object: expr,
          property,
          computed: true,
          start: expr.start,
          end: this.previous().end,
          line: expr.line,
          column: expr.column,
        };
      } else if (this.match(TokenType.DOT)) {
        // Property access
        const property = this.consume(TokenType.IDENTIFIER);
        expr = {
          type: 'MemberExpression',
          object: expr,
          property: { type: 'Identifier', name: property.value },
          computed: false,
          start: expr.start,
          end: this.previous().end,
          line: expr.line,
          column: expr.column,
        };
      } else if (this.match(TokenType.INCREMENT)) {
        // Postfix increment
        expr = {
          type: 'UpdateExpression',
          operator: '++',
          argument: expr,
          prefix: false,
          start: expr.start,
          end: this.previous().end,
          line: expr.line,
          column: expr.column,
        };
      } else if (this.match(TokenType.DECREMENT)) {
        // Postfix decrement
        expr = {
          type: 'UpdateExpression',
          operator: '--',
          argument: expr,
          prefix: false,
          start: expr.start,
          end: this.previous().end,
          line: expr.line,
          column: expr.column,
        };
      } else {
        break;
      }
    }

    return expr;
  }

  parsePrimary() {
    const token = this.peek();

    // Await expression
    if (this.match(TokenType.AWAIT)) {
      const argument = this.parsePrimary();
      return {
        type: 'AwaitExpression',
        argument,
        start: token.start,
        end: this.previous().end,
        line: token.line,
        column: token.column,
      };
    }

    // Literals
    if (this.match(TokenType.NUMBER)) {
      return {
        type: 'Literal',
        value: parseFloat(this.previous().value),
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    if (this.match(TokenType.STRING)) {
      return {
        type: 'Literal',
        value: this.previous().value,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    // Boolean literals
    if (this.match(TokenType.TRUE)) {
      return {
        type: 'Literal',
        value: true,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    if (this.match(TokenType.FALSE)) {
      return {
        type: 'Literal',
        value: false,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    // Null literal
    if (this.match(TokenType.NULL)) {
      return {
        type: 'Literal',
        value: null,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    // Undefined literal
    if (this.match(TokenType.UNDEFINED)) {
      return {
        type: 'Literal',
        value: undefined,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    // Arrays
    if (this.match(TokenType.LBRACKET)) {
      const elements = [];
      this.skipNewlines();

      while (!this.check(TokenType.RBRACKET) && !this.isAtEnd()) {
        elements.push(this.parseExpression());
        this.skipNewlines();
        if (!this.match(TokenType.COMMA)) {
          this.skipNewlines();
        }
      }

      this.consume(TokenType.RBRACKET);

      return {
        type: 'ArrayExpression',
        elements,
        start: token.start,
        end: this.previous().end,
        line: token.line,
        column: token.column,
      };
    }

    // Objects
    if (this.match(TokenType.LBRACE)) {
      const properties = [];
      this.skipNewlines();

      while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
        this.skipNewlines();
        if (this.check(TokenType.RBRACE)) break;

        const key = this.consume(TokenType.IDENTIFIER).value;
        this.skipNewlines();
        this.consume(TokenType.COLON);
        this.skipNewlines();
        const value = this.parseExpression();
        properties.push({ key, value });

        this.skipNewlines();
        this.match(TokenType.COMMA);
        this.skipNewlines();
      }

      this.consume(TokenType.RBRACE);

      return {
        type: 'ObjectExpression',
        properties,
        start: token.start,
        end: this.previous().end,
        line: token.line,
        column: token.column,
      };
    }

    // Identifiers
    if (this.match(TokenType.IDENTIFIER)) {
      return {
        type: 'Identifier',
        name: this.previous().value,
        start: token.start,
        end: token.end,
        line: token.line,
        column: token.column,
      };
    }

    // Parenthesized expressions
    if (this.match(TokenType.LPAREN)) {
      const expr = this.parseExpression();
      this.consume(TokenType.RPAREN);
      return expr;
    }

    throw new Error(`Unexpected token ${token.type} at line ${token.line}, column ${token.column}`);
  }

  parseArgumentList() {
    const args = [];

    if (this.peek().type !== TokenType.RPAREN) {
      do {
        args.push(this.parseExpression());
      } while (this.match(TokenType.COMMA));
    }

    return args;
  }

  makeBinaryExpression(operator, left, right) {
    return {
      type: 'BinaryExpression',
      operator,
      left,
      right,
      start: left.start,
      end: right.end,
      line: left.line,
      column: left.column,
    };
  }

  // Utility methods
  peek() {
    return this.tokens[this.position];
  }

  peekNext() {
    if (this.position + 1 < this.tokens.length) {
      return this.tokens[this.position + 1];
    }
    return null;
  }

  previous() {
    return this.tokens[this.position - 1];
  }

  advance() {
    if (!this.isAtEnd()) {
      this.position++;
    }
    return this.previous();
  }

  check(type) {
    if (this.isAtEnd()) return false;
    return this.peek().type === type;
  }

  match(...types) {
    for (const type of types) {
      if (this.check(type)) {
        this.advance();
        return true;
      }
    }
    return false;
  }

  consume(type) {
    if (this.check(type)) {
      return this.advance();
    }

    const token = this.peek();
    throw new Error(
      `Expected ${type} but got ${token.type} at line ${token.line}, column ${token.column}`
    );
  }

  skipNewlines() {
    while (this.match(TokenType.NEWLINE)) {
      // Skip
    }
  }

  isAtEnd() {
    return this.peek().type === TokenType.EOF;
  }
}



