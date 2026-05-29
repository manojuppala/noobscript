// Token types enumeration
export const TokenType = {
  // Literals
  STRING: 'STRING',
  NUMBER: 'NUMBER',
  IDENTIFIER: 'IDENTIFIER',
  TRUE: 'TRUE',
  FALSE: 'FALSE',
  NULL: 'NULL',
  UNDEFINED: 'UNDEFINED',

  // Keywords
  PRINT: 'PRINT',
  IF: 'IF',
  OTHERWISE: 'OTHERWISE',
  END: 'END',
  REPEAT: 'REPEAT',
  TIMES: 'TIMES',
  FOR: 'FOR',
  FROM: 'FROM',
  TO: 'TO',
  IN: 'IN',
  FUNCTION: 'FUNCTION',
  CREATE: 'CREATE',
  RETURN: 'RETURN',
  CLASS: 'CLASS',
  EXTENDS: 'EXTENDS',
  ASYNC: 'ASYNC',
  AWAIT: 'AWAIT',
  TRY: 'TRY',
  CATCH: 'CATCH',
  MATCH: 'MATCH',
  CASE: 'CASE',
  DEFAULT: 'DEFAULT',
  CONSTANT: 'CONSTANT',
  EXPORT: 'EXPORT',
  IMPORT: 'IMPORT',
  TEST: 'TEST',
  EXPECT: 'EXPECT',
  EQUAL: 'EQUAL',
  INTERFACE: 'INTERFACE',
  BREAK: 'BREAK',
  CONTINUE: 'CONTINUE',
  ELSEIF: 'ELSEIF',
  WHILE: 'WHILE',
  DO: 'DO',
  UNTIL: 'UNTIL',

  // Operators
  PLUS: 'PLUS',
  MINUS: 'MINUS',
  MULTIPLY: 'MULTIPLY',
  DIVIDE: 'DIVIDE',
  MODULO: 'MODULO',
  ASSIGN: 'ASSIGN',
  GREATER: 'GREATER',
  LESS: 'LESS',
  GREATER_EQUAL: 'GREATER_EQUAL',
  LESS_EQUAL: 'LESS_EQUAL',
  NOT_EQUAL: 'NOT_EQUAL',
  EQUALS: 'EQUALS',
  IS: 'IS',
  NOT: 'NOT',
  AND: 'AND',
  OR: 'OR',
  THAN: 'THAN',

  // Delimiters
  LPAREN: 'LPAREN',
  RPAREN: 'RPAREN',
  LBRACKET: 'LBRACKET',
  RBRACKET: 'RBRACKET',
  LBRACE: 'LBRACE',
  RBRACE: 'RBRACE',
  COMMA: 'COMMA',
  COLON: 'COLON',
  DOT: 'DOT',
  NEWLINE: 'NEWLINE',

  // Special
  EOF: 'EOF',
  UNKNOWN: 'UNKNOWN',
};

// Keywords map
export const KEYWORDS = new Map([
  ['print', TokenType.PRINT],
  ['if', TokenType.IF],
  ['otherwise', TokenType.OTHERWISE],
  ['end', TokenType.END],
  ['repeat', TokenType.REPEAT],
  ['times', TokenType.TIMES],
  ['for', TokenType.FOR],
  ['from', TokenType.FROM],
  ['to', TokenType.TO],
  ['in', TokenType.IN],
  ['function', TokenType.FUNCTION],
  ['create', TokenType.CREATE],
  ['return', TokenType.RETURN],
  ['class', TokenType.CLASS],
  ['extends', TokenType.EXTENDS],
  ['async', TokenType.ASYNC],
  ['await', TokenType.AWAIT],
  ['try', TokenType.TRY],
  ['catch', TokenType.CATCH],
  ['match', TokenType.MATCH],
  ['case', TokenType.CASE],
  ['default', TokenType.DEFAULT],
  ['constant', TokenType.CONSTANT],
  ['export', TokenType.EXPORT],
  ['import', TokenType.IMPORT],
  ['test', TokenType.TEST],
  ['expect', TokenType.EXPECT],
  ['equal', TokenType.EQUAL],
  ['equals', TokenType.EQUALS],
  ['interface', TokenType.INTERFACE],
  ['is', TokenType.IS],
  ['not', TokenType.NOT],
  ['and', TokenType.AND],
  ['or', TokenType.OR],
  ['greater', TokenType.GREATER],
  ['less', TokenType.LESS],
  ['than', TokenType.THAN],
  ['true', TokenType.TRUE],
  ['false', TokenType.FALSE],
  ['null', TokenType.NULL],
  ['undefined', TokenType.UNDEFINED],
  ['break', TokenType.BREAK],
  ['continue', TokenType.CONTINUE],
  ['elseif', TokenType.ELSEIF],
  ['while', TokenType.WHILE],
  ['do', TokenType.DO],
  ['until', TokenType.UNTIL],
]);

/**
 * Creates a new token
 * @param {string} type - Token type
 * @param {string} value - Token value
 * @param {number} line - Line number
 * @param {number} column - Column number
 * @param {number} start - Start position
 * @param {number} end - End position
 * @returns {{type: string, value: string, line: number, column: number, start: number, end: number}}
 */
export function createToken(type, value, line, column, start, end) {
  return { type, value, line, column, start, end };
}
