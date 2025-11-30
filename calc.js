class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }
}

// Example usage
const calc = new Calculator();

console.log('Addition: 10 + 5 =', calc.add(10, 5));
console.log('Subtraction: 10 - 5 =', calc.subtract(10, 5));
console.log('Multiplication: 10 * 5 =', calc.multiply(10, 5));

