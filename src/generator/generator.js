/**
 * Code Generator - converts AST to JavaScript
 */
export class Generator {
  constructor(ast) {
    this.ast = ast;
    this.indent = 0;
  }

  /**
   * Generate JavaScript code from AST
   * @returns {string} Generated JavaScript code
   */
  generate() {
    return this.generateProgram(this.ast);
  }

  generateProgram(node) {
    return node.body.map(stmt => this.generateStatement(stmt)).join('\n');
  }

  generateStatement(node) {
    switch (node.type) {
      case 'VariableDeclaration':
        return this.generateVariableDeclaration(node);
      case 'FunctionDeclaration':
        return this.generateFunctionDeclaration(node);
      case 'ClassDeclaration':
        return this.generateClassDeclaration(node);
      case 'IfStatement':
        return this.generateIfStatement(node);
      case 'LoopStatement':
        return this.generateLoopStatement(node);
      case 'ReturnStatement':
        return this.generateReturnStatement(node);
      case 'TryStatement':
        return this.generateTryStatement(node);
      case 'MatchStatement':
        return this.generateMatchStatement(node);
      case 'ExpressionStatement':
        return this.generateExpression(node.expression) + ';';
      case 'BreakStatement':
        return `${this.getIndent()}break;`;
      case 'ContinueStatement':
        return `${this.getIndent()}continue;`;
      case 'InputStatement':
        return this.generateInputStatement(node);
      default:
        throw new Error(`Unknown statement type: ${node.type}`);
    }
  }

  generateInputStatement(node) {
    const prompt = this.generateExpression(node.prompt);
    return `${this.getIndent()}prompt(${prompt});`;
  }

  generateVariableDeclaration(node) {
    const keyword = node.constant ? 'const' : 'let';
    const value = node.value ? this.generateExpression(node.value) : 'undefined';
    return `${this.getIndent()}${keyword} ${node.name} = ${value};`;
  }

  generateFunctionDeclaration(node) {
    const asyncKeyword = node.async ? 'async ' : '';
    const params = node.parameters.map(p => p.name).join(', ');
    const body = node.body.map(stmt => this.generateStatement(stmt)).join('\n');

    this.indent++;
    const indentedBody = node.body.map(stmt => {
      const generated = this.generateStatement(stmt);
      return this.getIndent() + generated.trim();
    }).join('\n');
    this.indent--;

    return `${this.getIndent()}${asyncKeyword}function ${node.name}(${params}) {\n${indentedBody}\n${this.getIndent()}}`;
  }

  generateClassDeclaration(node) {
    const extendsClause = node.superClass ? ` extends ${node.superClass}` : '';

    this.indent++;
    const methods = node.methods.map(method => {
      const asyncKeyword = method.async ? 'async ' : '';
      const params = method.parameters.map(p => p.name).join(', ');

      this.indent++;
      const body = method.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}${asyncKeyword}${method.name}(${params}) {\n${body}\n${this.getIndent()}}`;
    }).join('\n\n');
    this.indent--;

    return `${this.getIndent()}class ${node.name}${extendsClause} {\n${methods}\n${this.getIndent()}}`;
  }

  generateIfStatement(node) {
    const condition = this.generateExpression(node.condition);

    this.indent++;
    const consequent = node.consequent.map(stmt => {
      const generated = this.generateStatement(stmt);
      return this.getIndent() + generated.trim();
    }).join('\n');
    this.indent--;

    let result = `${this.getIndent()}if (${condition}) {\n${consequent}\n${this.getIndent()}}`;

    if (node.alternate) {
      this.indent++;
      const alternate = node.alternate.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      result += ` else {\n${alternate}\n${this.getIndent()}}`;
    }

    return result;
  }

  generateLoopStatement(node) {
    if (node.loopType === 'while') {
      const condition = this.generateExpression(node.condition);

      this.indent++;
      const body = node.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}while (${condition}) {\n${body}\n${this.getIndent()}}`;
    } else if (node.loopType === 'repeat') {
      const times = this.generateExpression(node.times);

      this.indent++;
      const body = node.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}for (let i = 0; i < ${times}; i++) {\n${body}\n${this.getIndent()}}`;
    } else if (node.loopType === 'for-range') {
      const startValue = this.generateExpression(node.startValue);
      const endValue = this.generateExpression(node.endValue);

      this.indent++;
      const body = node.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}for (let ${node.variable} = ${startValue}; ${node.variable} <= ${endValue}; ${node.variable}++) {\n${body}\n${this.getIndent()}}`;
    } else if (node.loopType === 'for-in') {
      const collection = this.generateExpression(node.collection);

      this.indent++;
      const body = node.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}for (const ${node.variable} of ${collection}) {\n${body}\n${this.getIndent()}}`;
    }

    throw new Error(`Unknown loop type: ${node.loopType}`);
  }

  generateReturnStatement(node) {
    if (node.value) {
      return `${this.getIndent()}return ${this.generateExpression(node.value)};`;
    }
    return `${this.getIndent()}return;`;
  }

  generateTryStatement(node) {
    this.indent++;
    const tryBlock = node.tryBlock.map(stmt => {
      const generated = this.generateStatement(stmt);
      return this.getIndent() + generated.trim();
    }).join('\n');
    this.indent--;

    this.indent++;
    const catchBlock = node.catchBlock.map(stmt => {
      const generated = this.generateStatement(stmt);
      return this.getIndent() + generated.trim();
    }).join('\n');
    this.indent--;

    return `${this.getIndent()}try {\n${tryBlock}\n${this.getIndent()}} catch (${node.catchVariable}) {\n${catchBlock}\n${this.getIndent()}}`;
  }

  generateMatchStatement(node) {
    // Convert match to switch statement
    const expression = this.generateExpression(node.expression);

    this.indent++;
    const cases = node.cases.map(c => {
      const caseValue = this.generateExpression(c.value);
      this.indent++;
      const caseBody = c.body.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      return `${this.getIndent()}case ${caseValue}:\n${caseBody}\n${this.getIndent()}  break;`;
    }).join('\n');

    let defaultCase = '';
    if (node.defaultCase) {
      this.indent++;
      const defaultBody = node.defaultCase.map(stmt => {
        const generated = this.generateStatement(stmt);
        return this.getIndent() + generated.trim();
      }).join('\n');
      this.indent--;

      defaultCase = `\n${this.getIndent()}default:\n${defaultBody}\n${this.getIndent()}  break;`;
    }
    this.indent--;

    return `${this.getIndent()}switch (${expression}) {\n${cases}${defaultCase}\n${this.getIndent()}}`;
  }

  generateExpression(node) {
    switch (node.type) {
      case 'BinaryExpression':
        return `${this.generateExpression(node.left)} ${node.operator} ${this.generateExpression(node.right)}`;
      case 'UnaryExpression':
        return `${node.operator}${this.generateExpression(node.argument)}`;
      case 'UpdateExpression':
        if (node.prefix) {
          return `${node.operator}${this.generateExpression(node.argument)}`;
        } else {
          return `${this.generateExpression(node.argument)}${node.operator}`;
        }
      case 'CallExpression':
        return this.generateCallExpression(node);
      case 'MemberExpression':
        return this.generateMemberExpression(node);
      case 'Identifier':
        return node.name;
      case 'Literal':
        if (typeof node.value === 'string') {
          return `"${node.value}"`;
        } else if (node.value === null) {
          return 'null';
        } else if (node.value === undefined) {
          return 'undefined';
        } else if (typeof node.value === 'boolean') {
          return node.value ? 'true' : 'false';
        }
        return String(node.value);
      case 'ArrayExpression':
        return `[${node.elements.map(e => this.generateExpression(e)).join(', ')}]`;
      case 'ObjectExpression':
        return this.generateObjectExpression(node);
      case 'AwaitExpression':
        return `await ${this.generateExpression(node.argument)}`;
      default:
        throw new Error(`Unknown expression type: ${node.type}`);
    }
  }

  generateCallExpression(node) {
    const callee = this.generateExpression(node.callee);
    const args = node.arguments.map(arg => this.generateExpression(arg)).join(', ');
    return `${callee}(${args})`;
  }

  generateMemberExpression(node) {
    const object = this.generateExpression(node.object);
    if (node.computed) {
      const property = this.generateExpression(node.property);
      return `${object}[${property}]`;
    } else {
      const property = this.generateExpression(node.property);
      return `${object}.${property}`;
    }
  }

  generateObjectExpression(node) {
    if (node.properties.length === 0) {
      return '{}';
    }

    const props = node.properties.map(prop => {
      const value = this.generateExpression(prop.value);
      return `${prop.key}: ${value}`;
    }).join(', ');

    return `{ ${props} }`;
  }

  getIndent() {
    return '  '.repeat(this.indent);
  }
}
