import { TokenType, KEYWORDS, createToken } from './token.js';

/**
 * Lexer class - tokenizes NoobScript source code
 */
export class Lexer {
  constructor(input) {
    this.input = input;
    this.position = 0;
    this.line = 1;
    this.column = 1;
  }

  /**
   * Tokenize the entire input
   * @returns {Array} Array of tokens
   */
  tokenize() {
    const tokens = [];

    while (this.position < this.input.length) {
      const token = this.nextToken();
      // Avoid consecutive newlines
      if (token.type !== TokenType.NEWLINE || 
          tokens.length === 0 || 
          tokens[tokens.length - 1].type !== TokenType.NEWLINE) {
        tokens.push(token);
      }
    }

    tokens.push(this.makeToken(TokenType.EOF, ''));
    return tokens;
  }

  /**
   * Get the next token
   * @returns {Object} Token object
   */
  nextToken() {
    this.skipWhitespace();

    if (this.position >= this.input.length) {
      return this.makeToken(TokenType.EOF, '');
    }

    const char = this.input[this.position];

    // Comments
    if (char === '#') {
      this.skipComment();
      return this.nextToken();
    }

    // Newlines
    if (char === '\n') {
      const token = this.makeToken(TokenType.NEWLINE, '\n');
      this.advance();
      this.line++;
      this.column = 1;
      return token;
    }

    // Strings
    if (char === '"' || char === "'") {
      return this.readString(char);
    }

    // Numbers
    if (this.isDigit(char)) {
      return this.readNumber();
    }

    // Identifiers and keywords
    if (this.isAlpha(char)) {
      return this.readIdentifier();
    }

    // Operators and delimiters
    return this.readOperator();
  }

  skipWhitespace() {
    while (this.position < this.input.length && /[ \t\r]/.test(this.input[this.position])) {
      this.advance();
    }
  }

  skipComment() {
    while (this.position < this.input.length && this.input[this.position] !== '\n') {
      this.advance();
    }
  }

  readString(quote) {
    const start = this.position;
    const startColumn = this.column;
    this.advance(); // Skip opening quote

    let value = '';
    while (this.position < this.input.length && this.input[this.position] !== quote) {
      if (this.input[this.position] === '\\') {
        this.advance();
        if (this.position < this.input.length) {
          const escapeChar = this.input[this.position];
          switch (escapeChar) {
            case 'n': value += '\n'; break;
            case 't': value += '\t'; break;
            case 'r': value += '\r'; break;
            case '\\': value += '\\'; break;
            case '"': value += '"'; break;
            case "'": value += "'"; break;
            default: value += escapeChar;
          }
          this.advance();
        }
      } else {
        value += this.input[this.position];
        this.advance();
      }
    }

    this.advance(); // Skip closing quote
    return createToken(TokenType.STRING, value, this.line, startColumn, start, this.position);
  }

  readNumber() {
    const start = this.position;
    const startColumn = this.column;
    let value = '';

    while (this.position < this.input.length && 
           (this.isDigit(this.input[this.position]) || this.input[this.position] === '.')) {
      value += this.input[this.position];
      this.advance();
    }

    return createToken(TokenType.NUMBER, value, this.line, startColumn, start, this.position);
  }

  readIdentifier() {
    const start = this.position;
    const startColumn = this.column;
    let value = '';

    while (this.position < this.input.length &&
           (this.isAlphaNumeric(this.input[this.position]) || this.input[this.position] === '_')) {
      value += this.input[this.position];
      this.advance();
    }

    const tokenType = KEYWORDS.get(value.toLowerCase()) || TokenType.IDENTIFIER;
    return createToken(tokenType, value, this.line, startColumn, start, this.position);
  }

  readOperator() {
    const start = this.position;
    const startColumn = this.column;
    const char = this.input[this.position];

    let type;
    let value;

    switch (char) {
      case '+':
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '+') {
          type = TokenType.INCREMENT;
          value = '++';
          this.advance();
        } else {
          type = TokenType.PLUS;
          value = '+';
        }
        break;
      case '-':
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '-') {
          type = TokenType.DECREMENT;
          value = '--';
          this.advance();
        } else {
          type = TokenType.MINUS;
          value = '-';
        }
        break;
      case '*':
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '*') {
          type = TokenType.POWER;
          value = '**';
          this.advance();
        } else {
          type = TokenType.MULTIPLY;
          value = '*';
        }
        break;
      case '/':
        type = TokenType.DIVIDE;
        value = '/';
        this.advance();
        break;
      case '%':
        type = TokenType.MODULO;
        value = '%';
        this.advance();
        break;
      case '=':
        type = TokenType.ASSIGN;
        value = '=';
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '=') {
          type = TokenType.EQUALS;
          value = '==';
          this.advance();
        }
        break;
      case '>':
        type = TokenType.GREATER;
        value = '>';
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '=') {
          type = TokenType.GREATER_EQUAL;
          value = '>=';
          this.advance();
        }
        break;
      case '<':
        type = TokenType.LESS;
        value = '<';
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '=') {
          type = TokenType.LESS_EQUAL;
          value = '<=';
          this.advance();
        }
        break;
      case '!':
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '=') {
          type = TokenType.NOT_EQUAL;
          value = '!=';
          this.advance();
        } else {
          type = TokenType.NOT;
          value = '!';
        }
        break;
      case '(':
        type = TokenType.LPAREN;
        value = '(';
        this.advance();
        break;
      case ')':
        type = TokenType.RPAREN;
        value = ')';
        this.advance();
        break;
      case '[':
        type = TokenType.LBRACKET;
        value = '[';
        this.advance();
        break;
      case ']':
        type = TokenType.RBRACKET;
        value = ']';
        this.advance();
        break;
      case '{':
        type = TokenType.LBRACE;
        value = '{';
        this.advance();
        break;
      case '}':
        type = TokenType.RBRACE;
        value = '}';
        this.advance();
        break;
      case ',':
        type = TokenType.COMMA;
        value = ',';
        this.advance();
        break;
      case ':':
        type = TokenType.COLON;
        value = ':';
        this.advance();
        break;
      case '.':
        this.advance();
        if (this.position < this.input.length && this.input[this.position] === '.') {
          type = TokenType.RANGE;
          value = '..';
          this.advance();
        } else {
          type = TokenType.DOT;
          value = '.';
        }
        break;
      default:
        type = TokenType.UNKNOWN;
        value = char;
        this.advance();
    }

    return createToken(type, value, this.line, startColumn, start, this.position);
  }

  advance() {
    this.position++;
    this.column++;
  }

  isDigit(char) {
    return /[0-9]/.test(char);
  }

  isAlpha(char) {
    return /[a-zA-Z]/.test(char);
  }

  isAlphaNumeric(char) {
    return /[a-zA-Z0-9]/.test(char);
  }

  makeToken(type, value) {
    return createToken(type, value, this.line, this.column, this.position, this.position + value.length);
  }
}
