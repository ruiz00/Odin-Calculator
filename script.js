
let firstOperand = '';
let secondOperand = '';
let currentOperation = null;
let shouldResetScreen = false;


const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.getElementById('equalsBtn');
const clearButton = document.getElementById('clearBtn');
const deleteButton = document.getElementById('deleteBtn');
const pointButton = document.getElementById('pointBtn');


function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    switch (operator) {
        case '+': return add(a, b);
        case '-': return subtract(a, b);
        case '*': return multiply(a, b);
        case '/': 
            if (b === 0) return null; 
            return divide(a, b);
        default: return null;
    }
}

function appendNumber(number) {
    if (display.textContent === '0' || shouldResetScreen) resetScreen();
    display.textContent += number;
}

function resetScreen() {
    display.textContent = '';
    shouldResetScreen = false;
}

function clear() {
    display.textContent = '0';
    firstOperand = '';
    secondOperand = '';
    currentOperation = null;
}

function appendPoint() {
    if (shouldResetScreen) resetScreen();
    if (display.textContent === '') display.textContent = '0';
    if (display.textContent.includes('.')) return; 
    display.textContent += '.';
}

function deleteNumber() {
    display.textContent = display.textContent.toString().slice(0, -1);
    if (display.textContent === '') display.textContent = '0';
}

function setOperation(operator) {
    if (currentOperation !== null && !shouldResetScreen) evaluate();
    
    firstOperand = display.textContent;
    currentOperation = operator;
    shouldResetScreen = true; 
}

function evaluate() {
    
    if (currentOperation === null || shouldResetScreen) return;
    
    
    if (currentOperation === '/' && display.textContent === '0') {
        display.textContent = "Nice try! 🤡";
        currentOperation = null;
        shouldResetScreen = true;
        return;
    }

    secondOperand = display.textContent;
    let result = operate(currentOperation, firstOperand, secondOperand);
    
    display.textContent = roundResult(result);
    currentOperation = null;
    shouldResetScreen = true; // Next digit input will start a fresh calculation
}

function roundResult(number) {
    
    return Math.round(number * 10000) / 10000;
}

numberButtons.forEach(button => 
    button.addEventListener('click', () => appendNumber(button.dataset.number))
);

operatorButtons.forEach(button => 
    button.addEventListener('click', () => setOperation(button.dataset.operator))
);

equalsButton.addEventListener('click', evaluate);
clearButton.addEventListener('click', clear);
deleteButton.addEventListener('click', deleteNumber);
pointButton.addEventListener('click', appendPoint);

// Keyboard Support (Extra Credit)
window.addEventListener('keydown', handleKeyboardInput);

function handleKeyboardInput(e) {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (e.key === '.') appendPoint();
    if (e.key === '=' || e.key === 'Enter') {
        e.preventDefault(); // Prevents "Enter" from clicking focused buttons again
        evaluate();
    }
    if (e.key === 'Backspace') deleteNumber();
    if (e.key === 'Escape') clear();
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        setOperation(e.key);
    }
}