#!/usr/bin/env node

/**
 * Node.js CLI Calculator Application
 * 
 * Supported Operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (*)
 * - Division (/)
 * 
 * Usage: node calculator.js <number1> <operation> <number2>
 * Example: node calculator.js 10 + 5
 */

class Calculator {
  /**
   * Addition operation
   * @param {number} a First number
   * @param {number} b Second number
   * @returns {number} Sum of a and b
   */
  add(a, b) {
    return a + b;
  }

  /**
   * Subtraction operation
   * @param {number} a First number
   * @param {number} b Second number
   * @returns {number} Difference of a and b
   */
  subtract(a, b) {
    return a - b;
  }

  /**
   * Multiplication operation
   * @param {number} a First number
   * @param {number} b Second number
   * @returns {number} Product of a and b
   */
  multiply(a, b) {
    return a * b;
  }

  /**
   * Division operation
   * @param {number} a Dividend
   * @param {number} b Divisor
   * @returns {number} Quotient of a divided by b
   * @throws {Error} If divisor is zero
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Error: Division by zero is not allowed');
    }
    return a / b;
  }

  /**
   * Performs calculation based on the operation
   * @param {number} num1 First operand
   * @param {string} operation The operation to perform (+, -, *, /)
   * @param {number} num2 Second operand
   * @returns {number} Result of the calculation
   */
  calculate(num1, operation, num2) {
    switch (operation) {
      case '+':
        return this.add(num1, num2);
      case '-':
        return this.subtract(num1, num2);
      case '*':
        return this.multiply(num1, num2);
      case '/':
        return this.divide(num1, num2);
      default:
        throw new Error(`Error: Unknown operation '${operation}'. Supported operations: +, -, *, /`);
    }
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);

  if (args.length !== 3) {
    console.error('Usage: node calculator.js <number1> <operation> <number2>');
    console.error('');
    console.error('Supported operations:');
    console.error('  +  Addition');
    console.error('  -  Subtraction');
    console.error('  *  Multiplication');
    console.error('  /  Division');
    console.error('');
    console.error('Example: node calculator.js 10 + 5');
    process.exit(1);
  }

  const num1 = parseFloat(args[0]);
  const operation = args[1];
  const num2 = parseFloat(args[2]);

  if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: Both operands must be valid numbers');
    process.exit(1);
  }

  try {
    const calculator = new Calculator();
    const result = calculator.calculate(num1, operation, num2);
    console.log(`${num1} ${operation} ${num2} = ${result}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = Calculator;
