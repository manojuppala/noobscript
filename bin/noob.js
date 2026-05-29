#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import { compile } from '../src/index.js';

const args = process.argv.slice(2);
const command = args[0];

function showHelp() {
  console.log(`
NoobScript Compiler
Usage: noob <command> [options]

Commands:
  build <file>       Compile a .noob file to JavaScript
  run <file>         Compile and run a .noob file
  help               Show this help message

Examples:
  noob build hello.noob
  noob run hello.noob
  `);
}

function buildFile(filePath) {
  try {
    const absolutePath = resolve(process.cwd(), filePath);

    if (!existsSync(absolutePath)) {
      console.error(`Error: File not found: ${filePath}`);
      process.exit(1);
    }

    const sourceCode = readFileSync(absolutePath, 'utf-8');
    const result = compile(sourceCode);

    // Determine output path
    const outputPath = absolutePath.replace(/\.noob$/, '.js');
    writeFileSync(outputPath, result.code, 'utf-8');

    console.log(`✓ Compiled ${filePath} -> ${basename(outputPath)}`);
    return outputPath;
  } catch (error) {
    console.error(`Compilation error: ${error.message}`);
    process.exit(1);
  }
}

async function runFile(filePath) {
  try {
    const outputPath = buildFile(filePath);

    // Import and run the compiled file
    console.log(`\n--- Running ${basename(filePath)} ---\n`);
    await import(`file://${outputPath}`);
  } catch (error) {
    console.error(`Runtime error: ${error.message}`);
    process.exit(1);
  }
}

// Command routing
switch (command) {
  case 'build':
    if (!args[1]) {
      console.error('Error: Please specify a file to build');
      showHelp();
      process.exit(1);
    }
    buildFile(args[1]);
    break;

  case 'run':
    if (!args[1]) {
      console.error('Error: Please specify a file to run');
      showHelp();
      process.exit(1);
    }
    runFile(args[1]);
    break;

  case 'help':
  case undefined:
    showHelp();
    break;

  default:
    console.error(`Error: Unknown command '${command}'`);
    showHelp();
    process.exit(1);
}
