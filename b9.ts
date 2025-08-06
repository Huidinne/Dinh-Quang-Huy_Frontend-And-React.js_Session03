function toNumber(value: string): number {
    const parsed: number = Number(value);
    if (isNaN(parsed)) {
        return NaN;
    }
    return parsed;
}

function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function divide(a: number, b: number): number {
    if (b === 0) {
        return NaN;
    }
    return a / b;
}

function power(base: number, exponent: number): number {
    return Math.pow(base, exponent);
}

function sqrt(base: number, root: number): number {
    if (root === 0) {
        return NaN;
    }
    return Math.pow(base, 1 / root);
}

function factorial(n: number): number {
    if (!Number.isInteger(n) || n < 0) {
        return NaN;
    }
    let result: number = 1;
    for (let i: number = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function calculate(operator: string): void {
    const input1: string = (document.getElementById("input1") as HTMLInputElement).value;
    const input2: string = (document.getElementById("input2") as HTMLInputElement).value;
    const resultEl: HTMLElement = document.getElementById("result") as HTMLElement;

    const num1: number = toNumber(input1);
    const num2: number = toNumber(input2);
    let result: number = NaN;

    if (operator === "+") {
        result = add(num1, num2);
    } else if (operator === "-") {
        result = subtract(num1, num2);
    } else if (operator === "*") {
        result = multiply(num1, num2);
    } else if (operator === "/") {
        result = divide(num1, num2);
    } else if (operator === "^") {
        result = power(num1, num2);
    } else if (operator === "√") {
        result = sqrt(num1, num2);
    } else if (operator === "!") {
        result = factorial(num1);
    }

       if (isNaN(result)) {
        resultEl.innerText = "Kết quả: Dữ liệu không hợp lệ hoặc phép toán sai";
    } else {
        resultEl.innerText = "Kết quả: " + result;
    }
}
