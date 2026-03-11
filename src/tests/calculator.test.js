const Calculator = require('../calculator');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add numbers from image example: 2 + 3 = 5', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    test('should add positive and negative numbers', () => {
      expect(calculator.add(10, -3)).toBe(7);
    });

    test('should add zero to a number', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });

    test('should handle decimal numbers', () => {
      expect(calculator.add(2.5, 3.5)).toBe(6);
    });

    test('should add large numbers', () => {
      expect(calculator.add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract numbers from image example: 10 - 4 = 6', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract resulting in negative number', () => {
      expect(calculator.subtract(5, 10)).toBe(-5);
    });

    test('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    test('should subtract zero from a number', () => {
      expect(calculator.subtract(7, 0)).toBe(7);
    });

    test('should handle decimal numbers', () => {
      expect(calculator.subtract(10.5, 3.2)).toBeCloseTo(7.3);
    });

    test('should subtract from zero', () => {
      expect(calculator.subtract(0, 5)).toBe(-5);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(calculator.multiply(45, 2)).toBe(90);
    });

    test('should multiply numbers from image example: 45 * 2 = 90', () => {
      expect(calculator.multiply(45, 2)).toBe(90);
    });

    test('should multiply positive by negative', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
    });

    test('should multiply two negative numbers', () => {
      expect(calculator.multiply(-4, -5)).toBe(20);
    });

    test('should multiply by zero', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
    });

    test('should multiply by one', () => {
      expect(calculator.multiply(42, 1)).toBe(42);
    });

    test('should handle decimal numbers', () => {
      expect(calculator.multiply(2.5, 4)).toBe(10);
    });

    test('should multiply large numbers', () => {
      expect(calculator.multiply(1000, 1000)).toBe(1000000);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should divide numbers from image example: 20 / 5 = 4', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should divide resulting in decimal', () => {
      expect(calculator.divide(10, 4)).toBe(2.5);
    });

    test('should divide positive by negative', () => {
      expect(calculator.divide(20, -5)).toBe(-4);
    });

    test('should divide two negative numbers', () => {
      expect(calculator.divide(-20, -5)).toBe(4);
    });

    test('should divide one by a number', () => {
      expect(calculator.divide(1, 2)).toBe(0.5);
    });

    test('should divide zero by a number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Error: Division by zero is not allowed');
    });

    test('should throw error for division by zero with negative dividend', () => {
      expect(() => calculator.divide(-10, 0)).toThrow('Error: Division by zero is not allowed');
    });

    test('should throw specific error message', () => {
      expect(() => calculator.divide(5, 0)).toThrow(Error);
    });

    test('should handle very small divisors', () => {
      expect(calculator.divide(1, 0.1)).toBe(10);
    });
  });

  describe('Calculate Method', () => {
    test('should perform addition using calculate method', () => {
      expect(calculator.calculate(2, '+', 3)).toBe(5);
    });

    test('should perform subtraction using calculate method', () => {
      expect(calculator.calculate(10, '-', 4)).toBe(6);
    });

    test('should perform multiplication using calculate method', () => {
      expect(calculator.calculate(45, '*', 2)).toBe(90);
    });

    test('should perform division using calculate method', () => {
      expect(calculator.calculate(20, '/', 5)).toBe(4);
    });

    test('should throw error for invalid operation', () => {
      expect(() => calculator.calculate(10, '~', 2)).toThrow('Error: Unknown operation');
    });

    test('should handle all four operations from image', () => {
      expect(calculator.calculate(2, '+', 3)).toBe(5);
      expect(calculator.calculate(10, '-', 4)).toBe(6);
      expect(calculator.calculate(45, '*', 2)).toBe(90);
      expect(calculator.calculate(20, '/', 5)).toBe(4);
    });
  });

  describe('Modulo', () => {
    test('should calculate remainder of division', () => {
      expect(calculator.modulo(10, 3)).toBe(1);
    });

    test('should calculate modulo from image example: 5 % 2 = 1', () => {
      expect(calculator.modulo(5, 2)).toBe(1);
    });

    test('should handle modulo with negative numbers', () => {
      expect(calculator.modulo(-10, 3)).toBe(-1);
    });

    test('should return zero when divisible', () => {
      expect(calculator.modulo(15, 5)).toBe(0);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calculator.modulo(10, 0)).toThrow('Error: Modulo by zero is not allowed');
    });

    test('should handle modulo with decimals', () => {
      expect(calculator.modulo(10.5, 3)).toBeCloseTo(1.5);
    });

    test('should handle modulo with large numbers', () => {
      expect(calculator.modulo(100, 7)).toBe(2);
    });

    test('should handle modulo where divisor is larger than dividend', () => {
      expect(calculator.modulo(3, 5)).toBe(3);
    });

    test('should handle negative modulo operations', () => {
      expect(calculator.modulo(-15, 4)).toBe(-3);
    });
  });

  describe('Power/Exponentiation', () => {
    test('should raise base to positive exponent', () => {
      expect(calculator.power(2, 8)).toBe(256);
    });

    test('should raise base to positive exponent from image: 2 ^ 3 = 8', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    test('should raise base to positive exponent: 3^4 = 81', () => {
      expect(calculator.power(3, 4)).toBe(81);
    });

    test('should handle zero exponent', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    test('should handle zero base with positive exponent', () => {
      expect(calculator.power(0, 5)).toBe(0);
    });

    test('should handle negative exponent', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    test('should handle fractional exponent', () => {
      expect(calculator.power(4, 0.5)).toBe(2);
    });

    test('should handle negative base with even exponent', () => {
      expect(calculator.power(-2, 2)).toBe(4);
    });

    test('should handle negative base with odd exponent', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    test('should handle decimal base and exponent', () => {
      expect(calculator.power(2.5, 2)).toBe(6.25);
    });

    test('should handle 10 to various powers', () => {
      expect(calculator.power(10, 2)).toBe(100);
      expect(calculator.power(10, 3)).toBe(1000);
    });

    test('should handle fractional power of 2', () => {
      expect(calculator.power(2, 0.5)).toBeCloseTo(1.414, 3);
    });
  });

  describe('Square Root', () => {
    test('should calculate square root of positive number', () => {
      expect(calculator.squareRoot(16)).toBe(4);
    });

    test('should calculate square root from image example: √16 = 4', () => {
      expect(calculator.squareRoot(16)).toBe(4);
    });

    test('should calculate square root of another positive number', () => {
      expect(calculator.squareRoot(25)).toBe(5);
    });

    test('should calculate square root of 2', () => {
      expect(calculator.squareRoot(2)).toBeCloseTo(1.414, 3);
    });

    test('should calculate square root of 9', () => {
      expect(calculator.squareRoot(9)).toBe(3);
    });

    test('should return zero for zero', () => {
      expect(calculator.squareRoot(0)).toBe(0);
    });

    test('should handle decimal input', () => {
      expect(calculator.squareRoot(6.25)).toBe(2.5);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calculator.squareRoot(-4)).toThrow('Error: Cannot calculate square root of a negative number');
    });

    test('should throw error for negative numbers with different values', () => {
      expect(() => calculator.squareRoot(-16)).toThrow('Error: Cannot calculate square root of a negative number');
      expect(() => calculator.squareRoot(-1)).toThrow('Error: Cannot calculate square root of a negative number');
    });

    test('should handle square root of 1', () => {
      expect(calculator.squareRoot(1)).toBe(1);
    });

    test('should handle square root of perfect squares', () => {
      expect(calculator.squareRoot(4)).toBe(2);
      expect(calculator.squareRoot(36)).toBe(6);
      expect(calculator.squareRoot(49)).toBe(7);
      expect(calculator.squareRoot(64)).toBe(8);
      expect(calculator.squareRoot(81)).toBe(9);
      expect(calculator.squareRoot(100)).toBe(10);
    });

    test('should handle square root of decimals', () => {
      expect(calculator.squareRoot(0.25)).toBe(0.5);
      expect(calculator.squareRoot(0.01)).toBe(0.1);
    });

    test('should handle square root of large numbers', () => {
      expect(calculator.squareRoot(10000)).toBe(100);
      expect(calculator.squareRoot(1000000)).toBe(1000);
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('should handle very large numbers', () => {
      expect(calculator.add(Number.MAX_VALUE - 100, 50)).toBeGreaterThan(0);
    });

    test('should maintain precision with decimal operations', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    test('should handle negative results correctly', () => {
      expect(calculator.subtract(5, 10)).toBe(-5);
      expect(calculator.multiply(-3, 4)).toBe(-12);
      expect(calculator.divide(-20, 4)).toBe(-5);
    });

    test('should handle identity operations', () => {
      expect(calculator.add(5, 0)).toBe(5);
      expect(calculator.multiply(7, 1)).toBe(7);
      expect(calculator.divide(8, 1)).toBe(8);
    });
  });
});
