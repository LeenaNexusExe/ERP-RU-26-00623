
/* =================================
   1. GET HTML ELEMENTS
================================= */

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const result = document.getElementById("result");

const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const multiplyBtn = document.getElementById("multiply");
const divideBtn = document.getElementById("divide");
const clearBtn = document.getElementById("clear");


/* =================================
   2. GET AND VALIDATE NUMBERS
================================= */

function getNumbers() {

    const firstValue = num1.value.trim();
    const secondValue = num2.value.trim();

    if (firstValue === "" || secondValue === "") {

        result.textContent = "Please enter both numbers!";

        return null;
    }

    const a = Number(firstValue);
    const b = Number(secondValue);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {

        result.textContent = "Please enter valid numbers!";

        return null;
    }

    return { a, b };

}


/* =================================
   3. DISPLAY RESULT
================================= */

function displayResult(answer) {

    if (!Number.isFinite(answer)) {

        result.textContent = "Result is too large!";

        return;
    }

    result.textContent = Number(answer.toPrecision(12));

}


/* =================================
   4. ADDITION FUNCTION
================================= */

function addition() {

    const numbers = getNumbers();

    if (numbers === null) return;

    const answer = numbers.a + numbers.b;

    displayResult(answer);

}


/* =================================
   5. SUBTRACTION FUNCTION
================================= */

function subtraction() {

    const numbers = getNumbers();

    if (numbers === null) return;

    const answer = numbers.a - numbers.b;

    displayResult(answer);

}


/* =================================
   6. MULTIPLICATION FUNCTION
================================= */

function multiplication() {

    const numbers = getNumbers();

    if (numbers === null) return;

    const answer = numbers.a * numbers.b;

    displayResult(answer);

}


/* =================================
   7. DIVISION FUNCTION
================================= */

function division() {

    const numbers = getNumbers();

    if (numbers === null) return;

    // Check division by zero

    if (numbers.b === 0) {

        result.textContent = "Cannot divide by zero!";

        return;
    }

    const answer = numbers.a / numbers.b;

    displayResult(answer);

}


/* =================================
   8. ADD EVENT LISTENERS
================================= */

addBtn.addEventListener("click", addition);

subtractBtn.addEventListener("click", subtraction);

multiplyBtn.addEventListener("click", multiplication);

divideBtn.addEventListener("click", division);


/* =================================
   9. CLEAR FUNCTION
================================= */

function clearCalculator() {

    num1.value = "";

    num2.value = "";

    result.textContent = "Your result will appear here";

}

clearBtn.addEventListener("click", clearCalculator);

