# JavaScript Quiz App

A lightweight, browser-based multiple-choice quiz that tests core JavaScript knowledge. It is built with plain HTML, CSS, and JavaScript; no frameworks, build tools, or dependencies are required.

## Features

- Includes 20 JavaScript multiple-choice questions.
- Displays one question at a time with four answer options.
- Gives 30 seconds to answer each question.
- Automatically moves to the next question when time expires.
- Calculates and displays the final score at the end of the quiz.
- Lets the user restart the quiz with a fresh score and timer.
- Uses a responsive, centered quiz layout.

## Run locally

1. Clone or download this repository.
2. Open the `js_projects/quizApp` folder.
3. Open `index.html` in any modern web browser.

No installation or server setup is needed.

## How to use

1. Read the displayed question and select an answer.
2. Click **Next** to submit the selected answer and continue.
3. If no answer is selected, clicking **Next** continues without awarding a point.
4. If the 30-second timer reaches zero, the quiz automatically advances to the next question.
5. After the last question, review the total score and choose **Restart Quiz** to play again.

## Project structure

```text
quizApp/
|-- index.html  # Quiz page structure
|-- style.css   # Quiz layout and visual styling
|-- script.js   # Questions, timer, scoring, and quiz controls
`-- ReadMe.md   # Project documentation
```

## Customizing questions

Questions are stored in the `quizQuestions` array in `script.js`. Each question uses this format:

```js
{
  question: "Your question goes here",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  answer: "Option 2"
}
```

Ensure that `answer` exactly matches one item in `options` so the score is calculated correctly.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript

## License

This project is available for learning and personal use.
