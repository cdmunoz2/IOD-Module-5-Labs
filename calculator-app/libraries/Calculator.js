const { randomUUID } = require("crypto");
const Logger = require("./Logger");

class Calculator {
  constructor() {
    this.id = randomUUID();
    this.logger = new Logger();
  }

  add(num1, num2) {
    const value = num1 + num2;
    this.logger.log("Calculator", this.id, `add(${num1}, ${num2}) = ${value}`);
    return value;
  }

  subtract(num1, num2) {
    const value = num1 - num2;
    this.logger.log(
      "Calculator",
      this.id,
      `subtract(${num1}, ${num2}) = ${value}`,
    );
    return value;
  }

  multiply(num1, num2) {
    const value = num1 * num2;
    this.logger.log(
      "Calculator",
      this.id,
      `multiply(${num1}, ${num2}) = ${value}`,
    );
    return value;
  }

  divide(num1, num2) {
    const value = num1 / num2;
    this.logger.log(
      "Calculator",
      this.id,
      `divide(${num1}, ${num2}) = ${value}`,
    );
    return value;
  }
}

module.exports = Calculator;
