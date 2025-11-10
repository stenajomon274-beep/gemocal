const displayOutput = document.querySelector('.output');
const displayHistory = document.querySelector('.history');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        if (value === 'AC') {
            currentInput = '';
            operator = '';
            previousInput = '';
            updateDisplay();
        } else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            updateDisplay();
        } else if (value === '%') {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) / 100).toString();
                updateDisplay();
            }
        } else if (value === '=') {
            if (currentInput && previousInput && operator) {
                calculate();
            }
        } else if (['/', '*', '-', '+'].includes(value)) {
            if (currentInput) {
                if (previousInput) {
                    calculate();
                }
                operator = value;
                previousInput = currentInput;
                currentInput = '';
                updateDisplay(true);
            }
        } else {
            currentInput += value;
            updateDisplay();
        }
    });
});

function updateDisplay(showOperator = false) {
    displayOutput.textContent = currentInput || '0';
    if (showOperator) {
        displayHistory.textContent = `${previousInput} ${operator}`;
    } else {
        displayHistory.textContent = previousInput ? `${previousInput} ${operator}` : '';
    }
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateDisplay();
}
