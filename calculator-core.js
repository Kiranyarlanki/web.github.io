class AdvancedCalculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.memory = parseFloat(localStorage.getItem('calculatorMemory')) || 0;
        this.history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];
        this.angleMode = localStorage.getItem('calculatorAngleMode') || 'DEG';
        this.theme = localStorage.getItem('calculatorTheme') || 'dark';
        this.historyEnabled = localStorage.getItem('calculatorHistoryEnabled') === 'true';
        this.clear();
        this.updateDisplay(); // Ensure display shows 0 initially
        this.initializeTheme();
        this.initializeHistoryVisibility();
        if (this.historyEnabled) {
            this.updateHistoryDisplay();
        }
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

        const expression = `${this.previousOperand} ${this.operation} ${this.currentOperand}`;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
            case '*':
                computation = prev * current;
                break;
            case '÷':
            case '/':
                if (current === 0) {
                    alert('Cannot divide by zero');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        const result = this.formatNumber(computation);
        
        // Add to history
        this.addToHistory(expression, result);
        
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
        if (this.historyEnabled) {
            this.addToHistory(`sin(${current})`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    cos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        const result = Math.cos(radians);
        if (this.historyEnabled) {
            this.addToHistory(`cos(${current})`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    tan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        const result = Math.tan(radians);
        if (this.historyEnabled) {
            this.addToHistory(`tan(${current})`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    asin() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < -1 || current > 1) {
            alert('Invalid input for arcsin');
            return;
        }
        const result = Math.asin(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        if (this.historyEnabled) {
            this.addToHistory(`sin⁻¹(${current})`, degrees);
        }
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    acos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < -1 || current > 1) {
            alert('Invalid input for arccos');
            return;
        }
        const result = Math.acos(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        if (this.historyEnabled) {
            this.addToHistory(`cos⁻¹(${current})`, degrees);
        }
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    atan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.atan(current);
        const degrees = this.angleMode === 'DEG' ? result * 180 / Math.PI : result;
        if (this.historyEnabled) {
            this.addToHistory(`tan⁻¹(${current})`, degrees);
        }
        this.currentOperand = degrees;
        this.shouldResetScreen = true;
    }

    log() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            alert('Invalid input for logarithm');
            return;
        }
        const result = Math.log10(current);
        if (this.historyEnabled) {
            this.addToHistory(`log(${current})`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    ln() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            alert('Invalid input for natural logarithm');
            return;
        }
        const result = Math.log(current);
        if (this.historyEnabled) {
            this.addToHistory(`ln(${current})`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    exp() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.exp(current);
        if (this.historyEnabled) {
            this.addToHistory(`e^${current}`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    power10() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.pow(10, current);
        if (this.historyEnabled) {
            this.addToHistory(`10^${current}`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    sqrt() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current < 0) {
            alert('Cannot calculate square root of negative number!');
            return;
        }
        const result = Math.sqrt(current);
        if (this.historyEnabled) {
            this.addToHistory(`√${current}`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    power() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.pow(current, 2);
        if (this.historyEnabled) {
            this.addToHistory(`${current}²`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    reciprocal() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current === 0) {
            alert('Cannot divide by zero!');
            return;
        }
        const result = 1 / current;
        if (this.historyEnabled) {
            this.addToHistory(`1/${current}`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    factorial() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current < 0 || current !== Math.floor(current)) {
            alert('Factorial requires non-negative integer');
            return;
        }
        if (current > 170) {
            alert('Number too large for factorial');
            return;
        }
        
        let result = 1;
        for (let i = 2; i <= current; i++) {
            result *= i;
        }
        if (this.historyEnabled) {
            this.addToHistory(`${current}!`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    abs() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = Math.abs(current);
        if (this.historyEnabled) {
            this.addToHistory(`|${current}|`, result);
        }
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
        if (this.historyEnabled) {
            this.addToHistory(`${current}%`, result);
        }
        this.currentOperand = result;
        this.shouldResetScreen = true;
    }

    random() {
        const result = Math.random();
        if (this.historyEnabled) {
            this.addToHistory('Random', result);
        }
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
        if (indicator) {
            if (this.memory !== 0) {
                indicator.classList.add('show');
            } else {
                indicator.classList.remove('show');
            }
        }
    }

    // History Functions
    addToHistory(expression, result) {
        if (!this.historyEnabled) return;
        
        const historyItem = {
            expression: expression,
            result: result,
            timestamp: new Date().toLocaleTimeString()
        };
        
        this.history.unshift(historyItem);
        
        // Limit history based on settings
        const historyLimit = parseInt(localStorage.getItem('calculatorHistoryLimit')) || 100;
        if (historyLimit !== 'unlimited' && this.history.length > historyLimit) {
            this.history = this.history.slice(0, historyLimit);
        }
        
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
        this.updateHistoryDisplay();
    }

    clearHistory() {
        this.history = [];
        localStorage.removeItem('calculatorHistory');
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('historyList');
        if (!historyList) return;
        
        if (this.history.length === 0) {
            historyList.innerHTML = '<div class="no-history">No calculations yet</div>';
            return;
        }
        
        historyList.innerHTML = '';
        this.history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">= ${item.result}</div>
            `;
            
            // Add click functionality to reuse calculation
            historyItem.addEventListener('click', () => {
                this.currentOperand = item.result.toString();
                this.updateDisplay();
            });
            
            historyList.appendChild(historyItem);
        });
    }

    loadFromHistory(value) {
        if (!this.historyEnabled) return;
        
        this.currentOperand = value;
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    // Theme Functions
    initializeTheme() {
        document.body.setAttribute('data-theme', this.theme);
        const themeIcon = document.querySelector('#theme-toggle i');
        if (themeIcon) {
            themeIcon.className = this.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('calculatorTheme', this.theme);
        this.initializeTheme();
    }

    toggleAngleMode() {
        this.angleMode = this.angleMode === 'DEG' ? 'RAD' : 'DEG';
        localStorage.setItem('calculatorAngleMode', this.angleMode);
        const angleModeElement = document.getElementById('angle-mode');
        if (angleModeElement) {
            angleModeElement.textContent = this.angleMode;
        }
    }

    initializeHistoryVisibility() {
        const historyNavToggle = document.getElementById('history-nav-toggle');
        const historyPanel = document.getElementById('history-panel');
        
        if (this.historyEnabled) {
            if (historyNavToggle) {
                historyNavToggle.style.display = 'flex';
            }
            if (historyPanel) {
                historyPanel.style.display = 'block';
            }
        } else {
            if (historyNavToggle) {
                historyNavToggle.style.display = 'none';
            }
            if (historyPanel) {
                historyPanel.style.display = 'none';
                historyPanel.classList.remove('show');
            }
        }
    }

    updateDisplay() {
        const currentElement = this.currentOperandElement || document.querySelector('.current-operand');
        const previousElement = this.previousOperandElement || document.querySelector('.previous-operand');
        
        if (currentElement) {
            const displayValue = this.currentOperand === '' ? '0' : this.formatNumber(this.currentOperand);
            currentElement.textContent = displayValue;
        }
        
        if (previousElement) {
            if (this.operation != null) {
                previousElement.textContent = `${this.formatNumber(this.previousOperand)} ${this.operation}`;
            } else {
                previousElement.textContent = '';
            }
        }
        
        // Update history display if history panel exists and has calculations
        this.updateHistoryDisplay();
    }

    formatNumber(number) {
        if (number === null || number === undefined || isNaN(number)) {
            return '0';
        }
        
        // Convert to string to handle the formatting
        let numStr = number.toString();
        
        // Handle very large or very small numbers that JavaScript converts to scientific notation
        if (numStr.includes('e') || numStr.includes('E')) {
            // Convert scientific notation back to normal form
            const num = parseFloat(number);
            
            // For very large numbers (> 1e15), show limited precision to avoid overflow
            if (Math.abs(num) >= 1e15) {
                return num.toFixed(0);
            }
            
            // For very small numbers (< 1e-6), show appropriate decimal places
            if (Math.abs(num) < 1e-6 && Math.abs(num) > 0) {
                return num.toFixed(15).replace(/\.?0+$/, '');
            }
            
            // For normal range, convert to fixed notation
            return num.toString();
        }
        
        // Handle regular numbers - limit decimal places to prevent display overflow
        const num = parseFloat(number);
        
        // If it's a whole number, return as is
        if (Number.isInteger(num)) {
            return num.toString();
        }
        
        // For decimal numbers, limit to reasonable precision
        const decimalStr = num.toString();
        const decimalPlaces = decimalStr.split('.')[1];
        
        if (decimalPlaces && decimalPlaces.length > 10) {
            // Limit to 10 decimal places and remove trailing zeros
            return num.toFixed(10).replace(/\.?0+$/, '');
        }
        
        return decimalStr;
    }
}

// Export for global use
window.AdvancedCalculator = AdvancedCalculator;

// Initialize calculator functionality
function initializeCalculator(calculator, isScientificMode = false) {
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
            calculator.appendNumber(button.textContent);
            calculator.updateDisplay();
        });
    });

    // Operation buttons
    document.querySelectorAll('[data-operation]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            calculator.chooseOperation(button.textContent);
            calculator.updateDisplay();
        });
    });

    // Equals button
    document.querySelectorAll('[data-equals]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
            calculator.compute();
            calculator.updateDisplay();
        });
    });

    // Clear button
    document.querySelectorAll('[data-all-clear]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
            calculator.clear();
            calculator.updateDisplay();
        });
    });

    // Delete button
    document.querySelectorAll('[data-delete]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.delete();
            calculator.updateDisplay();
        });
    });

    // Memory buttons
    document.querySelectorAll('[data-memory-clear]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.memoryClear();
            calculator.updateDisplay();
            updateMemoryIndicator();
        });
    });

    document.querySelectorAll('[data-memory-recall]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.memoryRecall();
            calculator.updateDisplay();
        });
    });

    document.querySelectorAll('[data-memory-add]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.memoryAdd();
            calculator.updateDisplay();
            updateMemoryIndicator();
        });
    });

    document.querySelectorAll('[data-memory-subtract]').forEach(button => {
        button.addEventListener('click', () => {
            addButtonPressEffect(button);
            calculator.memorySubtract();
            calculator.updateDisplay();
            updateMemoryIndicator();
        });
    });

    // Function buttons (for scientific calculator)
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

    // Helper function to update memory indicator
    function updateMemoryIndicator() {
        const memoryIndicator = document.getElementById('memoryIndicator');
        if (memoryIndicator && calculator) {
            if (calculator.memory !== 0) {
                memoryIndicator.classList.add('show');
            } else {
                memoryIndicator.classList.remove('show');
            }
        }
    }

    // Keyboard support
    if (localStorage.getItem('calculatorKeyboard') !== 'false') {
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9') {
                calculator.appendNumber(e.key);
                calculator.updateDisplay();
            }
            
            if (['+', '-', '×', '÷'].includes(e.key)) {
                document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
                const operatorBtn = Array.from(document.querySelectorAll('[data-operation]')).find(btn => btn.textContent === e.key);
                if (operatorBtn) operatorBtn.classList.add('active');
                calculator.chooseOperation(e.key);
                calculator.updateDisplay();
            }
            
            if (e.key === '*') {
                document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
                const operatorBtn = Array.from(document.querySelectorAll('[data-operation]')).find(btn => btn.textContent === '×');
                if (operatorBtn) operatorBtn.classList.add('active');
                calculator.chooseOperation('×');
                calculator.updateDisplay();
            }
            
            if (e.key === '/') {
                e.preventDefault();
                document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
                const operatorBtn = Array.from(document.querySelectorAll('[data-operation]')).find(btn => btn.textContent === '÷');
                if (operatorBtn) operatorBtn.classList.add('active');
                calculator.chooseOperation('÷');
                calculator.updateDisplay();
            }
            
            if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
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
                document.querySelectorAll('[data-operation]').forEach(btn => btn.classList.remove('active'));
                calculator.clear();
                calculator.updateDisplay();
            }

            if (e.key === '(' || e.key === ')') {
                calculator.appendBracket(e.key);
                calculator.updateDisplay();
            }
        });
    }

    // Initialize display
    calculator.updateDisplay();
    updateMemoryIndicator();
}

// Export for global use
window.initializeCalculator = initializeCalculator;
