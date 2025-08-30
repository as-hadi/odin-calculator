const display = document.querySelector("#display");
const clear = document.querySelector(".clear");
const del = document.querySelector(".delete");
const operator = document.querySelectorAll(".btnOperator");
const digit = document.querySelectorAll(".btnDigit");
const equals = document.querySelector(".btnEquals");
const plusMinus = document.querySelector(".btnPlusMinus");
const percent = document.querySelector(".btnPercent");


const calculate = (operator, a, b) => {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "×":
            return a * b;
        case "÷":
            return b === 0 ? "Error" : a/b;
        default:
            return b;
    }
}

let displayValue = "0";
display.value = displayValue;
let firstValue = null;
let currentOperator = null;
let waitForSecondValue = false;
let justCalculated = false;

digit.forEach((button) => {
    button.addEventListener("click", () => {
        const clicked = button.textContent;
        
        if (clicked === "." && displayValue.includes(".")) {
            return; 
        }

        if (displayValue === "0" && clicked !== ".") {
            displayValue = clicked;
        } else if (waitForSecondValue === true || justCalculated === true) {
            displayValue = clicked;
            waitForSecondValue = false;
            if (justCalculated) {
                firstValue = null;
            }
            justCalculated = false;
        } else {
            displayValue += clicked;
        }

        display.value = displayValue;
    });
});

operator.forEach((button) => {
    button.addEventListener("click", () => {
        const currentValue = parseFloat(displayValue);

        if (firstValue === null) {
            firstValue = currentValue;
        } else if (currentOperator && !waitForSecondValue) {
            const result = calculate(currentOperator, firstValue, parseFloat(displayValue));
            firstValue = result;
            displayValue = result;
            display.value = displayValue;
        }

        currentOperator = button.textContent;
        waitForSecondValue = true;
    });
});


const equal  = () => {
    equals.addEventListener("click", () => {
        if (currentOperator !== null && !waitForSecondValue) {
            const secondValue = parseFloat(displayValue);
            const result = calculate(currentOperator, firstValue, secondValue);
            
            displayValue = result;
            display.value = displayValue;

            
            firstValue = result;
            currentOperator = null;
            waitForSecondValue = false;
            justCalculated = true;

        }
    })
}

equal();

const clearBtn = () => {
    clear.addEventListener("click", () => {
        displayValue = "0"
        firstValue = null;
        currentOperator = null;
        waitForSecondValue = false;

        display.value = displayValue;
        justCalculated = false;
    });
}

clearBtn();

const delBtn = () => {
    del.addEventListener("click", () => {
        if (justCalculated) return;
        displayValue = displayValue.toString().slice(0, -1);
        
        if (displayValue === "" || displayValue === "-") {
            displayValue = "0";
        }
        
        display.value = displayValue;

        
    });
}

delBtn();

const plusMinusBtn = () => {
    plusMinus.addEventListener("click", () => {
        if (displayValue === "Error") return;
        displayValue = parseFloat(displayValue) * -1;
        display.value = displayValue;
    });
}

plusMinusBtn();


const percentBtn = () => {
    percent.addEventListener("click", () => {
        if (displayValue === "Error") return;
        displayValue = parseFloat(displayValue) / 100;
        display.value = displayValue;
    });
}

percentBtn();

