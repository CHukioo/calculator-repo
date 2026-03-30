/**
 * Calculator Application - Script
 * This module handles all calculator logic and DOM interactions
 */

class Calculator {
    constructor() {
        this.display = document.querySelector('.display');
        this.buttons = document.querySelectorAll('.btn');
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.shouldResetDisplay = false;

        this.init();
    }

    /**
     * Initialize event listeners
     */
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', () => this.handleButtonClick(button));
        });

        // Keyboard support
        document.addEventListener('keydown', (event) => this.handleKeyPress(event));
    }

    /**
     * Handle button click events
     * @param {Element} button - The clicked button element
     */
    handleButtonClick(button) {
        const value = button.dataset.value;

        if (value === 'clear') {
            this.clear();
        } else if (button.classList.contains('operator')) {
            this.setOperator(value);
        } else if (value === '=') {
            this.calculate();
        } else if (value === '.') {
            this.addDecimal();
        } else {
            this.appendNumber(value);
        }
    }

    /**
     * Handle keyboard input
     * @param {Event} event - The keyboard event
     */
    handleKeyPress(event) {
        const key = event.key;

        if (/[0-9]/.test(key)) {
            this.appendNumber(key);
        } else if (['+', '-', '*', '/'].includes(key)) {
            this.setOperator(key);
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            this.calculate();
        } else if (key === '.') {
            this.addDecimal();
        } else if (key === 'Backspace') {
            this.backspace();
        } else if (key === 'Escape') {
            this.clear();
        }
    }

    /**
     * Append a number to the display
     * @param {string} num - The number to append
     */
    appendNumber(num) {
        if (this.shouldResetDisplay) {
            this.currentValue = num;
            this.shouldResetDisplay = false;
        } else {
            this.currentValue = this.currentValue === '0' ? num : this.currentValue + num;
        }
        this.updateDisplay();
    }

    /**
     * Add a decimal point to the current value
     */
    addDecimal() {
        if (this.shouldResetDisplay) {
            this.currentValue = '0.';
            this.shouldResetDisplay = false;
        } else if (!this.currentValue.includes('.')) {
            this.currentValue += '.';
        }
        this.updateDisplay();
    }

    /**
     * Remove the last digit from the display
     */
    backspace() {
        if (this.currentValue.length > 1) {
            this.currentValue = this.currentValue.slice(0, -1);
        } else {
            this.currentValue = '0';
        }
        this.updateDisplay();
    }

    /**
     * Set the operator for the calculation
     * @param {string} op - The operator (+, -, *, /)
     */
    setOperator(op) {
        if (this.operator !== null) {
            this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operator = op;
        this.shouldResetDisplay = true;
    }

    /**
     * Perform the calculation
     */
    calculate() {
        if (this.operator === null || this.shouldResetDisplay) {
            return;
        }

        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        let result;

        try {
            switch (this.operator) {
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
                    if (current === 0) {
                        this.displayError('Error: Division by zero');
                        return;
                    }
                    result = prev / current;
                    break;
                default:
                    return;
            }

            // Round to avoid floating point errors
            result = Math.round(result * 1000000) / 1000000;

            this.currentValue = result.toString();
            this.operator = null;
            this.previousValue = '';
            this.shouldResetDisplay = true;
            this.updateDisplay();
        } catch (error) {
            this.displayError('Error: Invalid operation');
        }
    }

    /**
     * Clear the calculator
     */
    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    /**
     * Update the display with the current value
     */
    updateDisplay() {
        this.display.textContent = this.currentValue;
    }

    /**
     * Display an error message
     * @param {string} message - The error message to display
     */
    displayError(message) {
        this.display.textContent = message;
        this.currentValue = '0';
        this.operator = null;
        this.shouldResetDisplay = true;
    }
}

// Initialize calculator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
    console.log('Calculator initialized successfully');
});
