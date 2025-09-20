# Advanced Calculator App

A modern, responsive calculator web application that supports all basic arithmetic operations and advanced mathematical functions.

## Features

### Basic Operations
- **Addition (+)**: Add two or more numbers
- **Subtraction (-)**: Subtract numbers
- **Multiplication (×)**: Multiply numbers
- **Division (÷)**: Divide numbers with zero-division protection

### Advanced Functions
- **Square Root (√)**: Calculate square root of positive numbers
- **Power (x²)**: Calculate square of a number
- **Percentage (%)**: Convert number to percentage (divide by 100)

### User Interface Features
- **Modern Design**: Sleek, dark theme with gradient background
- **Responsive Layout**: Works on desktop and mobile devices
- **Visual Feedback**: Button press animations and hover effects
- **Keyboard Support**: Full keyboard navigation and input
- **Error Handling**: Prevents invalid operations and displays helpful messages

## How to Use

### Mouse/Touch Input
1. Click number buttons (0-9) to input numbers
2. Click operator buttons (+, -, ×, ÷) to select operations
3. Click the equals button (=) to calculate results
4. Use the Clear button to reset the calculator
5. Use the delete button (⌫) to remove the last digit

### Keyboard Shortcuts
- **Numbers (0-9)**: Input numbers
- **Operators (+, -, *, /)**: Select operations
- **Enter or =**: Calculate result
- **Decimal (.)**: Add decimal point
- **Backspace**: Delete last digit
- **Escape or C**: Clear calculator

### Advanced Functions
- **√ button**: Calculate square root of the current number
- **x² button**: Square the current number
- **% button**: Convert current number to percentage

## File Structure
```
calculator_app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation file
```

## Getting Started

1. Open `index.html` in any modern web browser
2. Start calculating! No additional setup required

## Browser Compatibility

This calculator works in all modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Technical Details

### Architecture
- **Object-Oriented Design**: Uses ES6 classes for clean code organization
- **Event-Driven**: Responsive to both mouse and keyboard events
- **Error Handling**: Comprehensive validation and user feedback
- **Responsive CSS**: Grid layout with mobile-first design

### Security Features
- Input validation to prevent code injection
- Safe mathematical evaluation
- Finite number checking to prevent overflow errors

## Customization

You can easily customize the calculator by modifying:
- **Colors**: Update CSS variables in `styles.css`
- **Layout**: Modify the grid structure in the `.buttons` class
- **Functions**: Add new mathematical operations in `script.js`

## Future Enhancements

The calculator is designed to be extensible. Potential additions include:
- Scientific functions (sin, cos, tan, log)
- Memory functions (M+, M-, MR, MC)
- History of calculations
- Themes and color schemes
- Unit conversions

## License

This project is open source and available under the MIT License.

---

**Enjoy calculating!** 🧮
