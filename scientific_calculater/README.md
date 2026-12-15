# Scientific Calculator

A browser-based scientific calculator built with HTML, CSS, JavaScript, and [Math.js](https://mathjs.org/). It evaluates expressions entered with the calculator buttons and shows the result in the display.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division, and percentages.
- Scientific operations: factorial, powers, square roots, exponential values, and logarithmic functions.
- Trigonometric functions: sine, cosine, and tangent.
- Trigonometric input is interpreted in degrees.
- Mathematical constants including `pi`, `e`, `LOG2E`, and `LOG10E`.
- Decimal-entry guard that prevents more than one decimal point in the current number.
- Clear and backspace controls.
- Invalid-expression feedback that clears automatically after two seconds.

## Run locally

1. Clone or download this repository.
2. Open the `js_projects/scientific_calculater` folder.
3. Open `index.html` in a modern web browser.

The page loads Math.js from the cdnjs CDN, so an internet connection is required for calculations unless you replace the CDN link with a local copy of Math.js.

## How to use

1. Use the number and operator buttons to compose an expression.
2. Use parentheses to control the order of operations when needed.
3. For functions such as `sin(` or `sqrt(`, enter the value and close the parenthesis before evaluating.
4. Select `=` to calculate the expression.
5. Select **Clear** to reset the display or the backspace button to remove the last character.

### Examples

```text
2 + 3 * 4
sqrt(81)
sin(30)
5!
```

## Project structure

```text
scientific_calculater/
|-- index.html  # Calculator markup and button controls
|-- styele.css  # Calculator styling
|-- script.js   # Display handling and expression evaluation
`-- README.md   # Project documentation
```

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Math.js (loaded from cdnjs)

## License

This project is available for learning and personal use.
