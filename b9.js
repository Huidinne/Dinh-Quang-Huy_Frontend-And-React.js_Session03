"use strict";
function toNumber(value) {
    const parsed = Number(value);
    if (isNaN(parsed)) {
        return NaN;
    }
    return parsed;
}
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        return NaN;
    }
    return a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    if (root === 0) {
        return NaN;
    }
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        return NaN;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
function calculate(operator) {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;
    const resultEl = document.getElementById("result");
    const num1 = toNumber(input1);
    const num2 = toNumber(input2);
    let result = NaN;
    if (operator === "+") {
        result = add(num1, num2);
    }
    else if (operator === "-") {
        result = subtract(num1, num2);
    }
    else if (operator === "*") {
        result = multiply(num1, num2);
    }
    else if (operator === "/") {
        result = divide(num1, num2);
    }
    else if (operator === "^") {
        result = power(num1, num2);
    }
    else if (operator === "√") {
        result = sqrt(num1, num2);
    }
    else if (operator === "!") {
        result = factorial(num1);
    }
    if (isNaN(result)) {
        resultEl.innerText = "Kết quả: Dữ liệu không hợp lệ hoặc phép toán sai";
    }
    else {
        resultEl.innerText = "Kết quả: " + result;
    }
}
