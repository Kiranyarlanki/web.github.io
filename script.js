class AdvancedCalculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.memory = 0;
        this.history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];
        this.angleMode = 'DEG'; // DEG or RAD
        this.isScientificMode = false;
        this.theme = localStorage.getItem('calculatorTheme') || 'dark';
        this.clear();
        this.initializeTheme();
        this.updateHistoryDisplay();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.bracketCount = 0;
    }

    clearEntry() {
        this.currentOperand = '';
    }

    delete() {
        if (this.shouldResetScreen) return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    appendBracket(bracket) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        
        if (bracket === '(') {
            this.bracketCount++;
            this.currentOperand += '(';
        } else if (bracket === ')' && this.bracketCount > 0) {
            this.bracketCount--;
            this.currentOperand += ')';
        }
    }

    appendConstant(constant) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        
        const value = constant === 'pi' ? Math.PI : Math.E;
        this.currentOperand = value.toString();
        this.shouldResetScreen = true;
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.showError('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.addToHistory(`${this.previousOperand} ${this.operation} ${this.currentOperand}`, computation);
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    // Scientific Functions
    sin() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        const result = Math.sin(radians);
        this.addToHistory(`sin(${current})`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    cos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        const result = Math.cos(radians);
        this.addToHistory(`cos(${current})`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    tan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        const result = Math.tan(radians);
        this.addToHistory(`tan(${current})`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    asin() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < -1 || current > 1) {
            this.showError('Invalid input for arcsin');
            return;
        }
        const result = Math.asin(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        this.addToHistory(`sin⁻¹(${current})`, degrees);
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    acos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < -1 || current > 1) {
            this.showError('Invalid input for arccos');
            return;
        }
        const result = Math.acos(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        this.addToHistory(`cos⁻¹(${current})`, degrees);
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    atan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.atan(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        this.addToHistory(`tan⁻¹(${current})`, degrees);
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    log() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            this.showError('Invalid input for logarithm');
            return;
        }
        const result = Math.log10(current);
        this.addToHistory(`log(${current})`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    ln() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            this.showError('Invalid input for natural logarithm');
            return;
        }
        const result = Math.log(current);
        this.addToHistory(`ln(${current})`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    exp() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.exp(current);
        this.addToHistory(`e^${current}`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    power10() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.pow(10, current);
        this.addToHistory(`10^${current}`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    sqrt() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current < 0) {
            this.showError('Cannot calculate square root of negative number!');
            return;
        }
        const result = Math.sqrt(current);
        this.addToHistory(`√${current}`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    power() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.pow(current, 2);
        this.addToHistory(`${current}²`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    reciprocal() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current === 0) {
            this.showError('Cannot divide by zero!');
            return;
        }
        const result = 1 / current;
        this.addToHistory(`1/${current}`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    factorial() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < 0 || current !== Math.floor(current)) {
            this.showError('Factorial requires non-negative integer');
            return;
        }
        if (current > 170) {
            this.showError('Number too large for factorial');
            return;
        }
        
        let result = 1;
        for (let i = 2; i <= current; i++) {
            result *= i;
        }
        this.addToHistory(`${current}!`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    abs() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.abs(current);
        this.addToHistory(`|${current}|`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    negate() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = -current;
    }

    percent() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = current / 100;
        this.addToHistory(`${current}%`, result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    random() {
        const result = Math.random();
        this.addToHistory('Random', result);
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    // Memory Functions
    memoryClear() {
        this.memory = 0;
        this.updateMemoryIndicator();
    }

    memoryRecall() {
        this.currentOperand = this.memory;
        this.shouldResetScreen = true;
    }

    memoryAdd() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.memory += current;
            this.updateMemoryIndicator();
        }
    }

    memorySubtract() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.memory -= current;
            this.updateMemoryIndicator();
        }
    }

    updateMemoryIndicator() {
        const indicator = document.getElementById('memory-indicator');
        if (this.memory !== 0) {
            indicator.classList.add('show');
        } else {
            indicator.classList.remove('show');
        }
    }

    // History Functions
    addToHistory(expression, result) {
        const historyItem = {
            expression: expression,
            result: result,
            timestamp: new Date().toLocaleTimeString()
        };
        
        this.history.unshift(historyItem);
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }
        
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('history-list');
        
        if (this.history.length === 0) {
            historyList.innerHTML = '<div class="no-history">No calculations yet</div>';
            return;
        }
        
        historyList.innerHTML = this.history.map(item => `
            <div class="history-item" onclick="calculator.loadFromHistory('${item.result}')">
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">${this.formatNumber(item.result)}</div>
            </div>
        `).join('');
    }

    loadFromHistory(result) {
        this.currentOperand = result;
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    clearHistory() {
        this.history = [];
        localStorage.removeItem('calculatorHistory');
        this.updateHistoryDisplay();
    }

    // Theme Functions
    initializeTheme() {
        document.body.setAttribute('data-theme', this.theme);
        const themeIcon = document.querySelector('#theme-toggle i');
        themeIcon.className = this.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('calculatorTheme', this.theme);
        this.initializeTheme();
    }

    toggleAngleMode() {
        this.angleMode = this.angleMode === 'DEG' ? 'RAD' : 'DEG';
        document.getElementById('angle-mode').textContent = this.angleMode;
    }

    toggleMode(mode) {
        this.isScientificMode = mode === 'scientific';
        const basicButtons = document.querySelector('.basic-buttons');
        const scientificButtons = document.querySelector('.scientific-buttons');
        const calculator = document.querySelector('.calculator');
        
        if (this.isScientificMode) {
            scientificButtons.style.display = 'grid';
            calculator.classList.add('scientific-mode');
        } else {
            scientificButtons.style.display = 'none';
            calculator.classList.remove('scientific-mode');
        }
    }

    showError(message) {
        this.currentOperandElement.classList.add('error');
        this.currentOperandElement.textContent = 'Error';
        setTimeout(() => {
            this.currentOperandElement.classList.remove('error');
            this.clear();
            this.updateDisplay();
        }, 2000);
        console.error(message);
    }

    formatNumber(number) {
        if (number === '') return '0';
        
        const stringNumber = number.toString();
        if (stringNumber.length > 12) {
            return parseFloat(number).toExponential(6);
        }
        
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.formatNumber(this.currentOperand) || '0';
        
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.formatNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

// Initialize calculator
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const calculator = new AdvancedCalculator(previousOperandElement, currentOperandElement);

// Button event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add visual feedback for button presses
    function addButtonPressEffect(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 150);
    }

    // Number buttons
    document.querySelectorAll('[data-number]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.appendNumber(button.getAttribute('data-number'));
            calculator.updateDisplay();
        });
    });

    // Operator buttons
    document.querySelectorAll('[data-operator]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            calculator.chooseOperation(button.getAttribute('data-operator'));
            calculator.updateDisplay();
        });
    });

    // Action buttons
    document.querySelectorAll('[data-action]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            const action = button.getAttribute('data-action');
            
            switch(action) {
                case 'equals':
                    document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
                    calculator.compute();
                    break;
                case 'clear':
                    document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
                    calculator.clear();
                    break;
                case 'clear-entry':
                    calculator.clearEntry();
                    break;
                case 'delete':
                    calculator.delete();
                    break;
                case 'decimal':
                    calculator.appendNumber('.');
                    break;
            }
            calculator.updateDisplay();
        });
    });

    // Function buttons
    document.querySelectorAll('[data-function]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            const func = button.getAttribute('data-function');
            
            switch(func) {
                case 'sqrt': calculator.sqrt(); break;
                case 'power': calculator.power(); break;
                case 'reciprocal': calculator.reciprocal(); break;
                case 'negate': calculator.negate(); break;
                case 'percent': calculator.percent(); break;
                case 'sin': calculator.sin(); break;
                case 'cos': calculator.cos(); break;
                case 'tan': calculator.tan(); break;
                case 'asin': calculator.asin(); break;
                case 'acos': calculator.acos(); break;
                case 'atan': calculator.atan(); break;
                case 'log': calculator.log(); break;
                case 'ln': calculator.ln(); break;
                case 'exp': calculator.exp(); break;
                case 'power10': calculator.power10(); break;
                case 'factorial': calculator.factorial(); break;
                case 'abs': calculator.abs(); break;
                case 'random': calculator.random(); break;
            }
            calculator.updateDisplay();
        });
    });

    // Memory buttons
    document.querySelectorAll('[data-memory]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            const memory = button.getAttribute('data-memory');
            
            switch(memory) {
                case 'clear': calculator.memoryClear(); break;
                case 'recall': calculator.memoryRecall(); break;
                case 'add': calculator.memoryAdd(); break;
                case 'subtract': calculator.memorySubtract(); break;
            }
            calculator.updateDisplay();
        });
    });

    // Constant buttons
    document.querySelectorAll('[data-constant]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.appendConstant(button.getAttribute('data-constant'));
            calculator.updateDisplay();
        });
    });

    // Bracket buttons
    document.querySelectorAll('[data-bracket]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.appendBracket(button.getAttribute('data-bracket'));
            calculator.updateDisplay();
        });
    });

    // Mode toggle buttons
    document.querySelectorAll('[data-mode]').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('[data-mode]').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            calculator.toggleMode(button.getAttribute('data-mode'));
        });
    });

    // Angle mode toggle
    document.querySelectorAll('[data-mode-toggle="angle"]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.toggleAngleMode();
        });
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
        calculator.toggleTheme();
    });

    // History toggle
    document.getElementById('history-toggle').addEventListener('click', () => {
        const historyPanel = document.getElementById('history-panel');
        const button = document.getElementById('history-toggle');
        historyPanel.classList.toggle('show');
        button.classList.toggle('active');
    });

    // Clear history
    document.getElementById('clear-history').addEventListener('click', () => {
        calculator.clearHistory();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
            calculator.appendNumber(e.key);
            calculator.updateDisplay();
        }
        
        if (['+', '-', '*', '/'].includes(e.key)) {
            document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
            const operatorBtn = document.querySelector(`[data-operator="${e.key}"]`);
            if (operatorBtn) operatorBtn.classList.add('active');
            calculator.chooseOperation(e.key);
            calculator.updateDisplay();
        }
        
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
            calculator.compute();
            calculator.updateDisplay();
        }
        
        if (e.key === '.') {
            calculator.appendNumber('.');
            calculator.updateDisplay();
        }
        
        if (e.key === 'Backspace') {
            calculator.delete();
            calculator.updateDisplay();
        }
        
        if (e.key === 'Escape') {
            document.querySelectorAll('[data-operator]').forEach(btn => btn.classList.remove('active'));
            calculator.clear();
            calculator.updateDisplay();
        }

        if (e.key === '(' || e.key === ')') {
            calculator.appendBracket(e.key);
            calculator.updateDisplay();
        }
    });

    // Initialize display
    calculator.updateDisplay();
    calculator.updateMemoryIndicator();
});

// Export calculator for potential future extensions
window.AdvancedCalculator = AdvancedCalculator;
