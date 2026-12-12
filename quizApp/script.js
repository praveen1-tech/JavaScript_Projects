// array of objects consists of questions
const quizQuestions = [
    {
        question: "Which keyword is used to declare a block-scoped variable that can be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: "let"
    },
    {
        question: "What is the output of typeof null?",
        options: ["null", "undefined", "object", "number"],
        answer: "object"
    },
    {
        question: "Which of the following is NOT a primitive data type in JavaScript?",
        options: ["string", "boolean", "object", "number"],
        answer: "object"
    },
    {
        question: "What is the output of 2 + '2'?",
        options: ["4", "22", "NaN", "Error"],
        answer: "22"
    },
    {
        question: "What is the difference between == and ===?",
        options: [
            "Both check value and type",
            "== checks value only, === checks value and type",
            "=== checks value only, == checks type",
            "There is no difference"
        ],
        answer: "== checks value only, === checks value and type"
    },
    {
        question: "What is the output of Boolean('')?",
        options: ["true", "false", "undefined", "null"],
        answer: "false"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "What is the output of [1, 2, 3].length?",
        options: ["2", "3", "4", "undefined"],
        answer: "3"
    },
    {
        question: "What does the map() method return?",
        options: [
            "A new array",
            "The original array only",
            "A boolean value",
            "An object"
        ],
        answer: "A new array"
    },
    {
        question: "Which method removes the last element from an array?",
        options: ["shift()", "unshift()", "pop()", "splice()"],
        answer: "pop()"
    },
    {
        question: "What is the output of typeof NaN?",
        options: ["NaN", "undefined", "number", "object"],
        answer: "number"
    },
    {
        question: "What is hoisting in JavaScript?",
        options: [
            "Moving functions to another file",
            "JavaScript's behavior of processing declarations before execution",
            "Converting variables into constants",
            "Executing code asynchronously"
        ],
        answer: "JavaScript's behavior of processing declarations before execution"
    },
    {
        question: "What happens when a const variable is reassigned?",
        options: [
            "The value changes",
            "It becomes undefined",
            "A TypeError is thrown",
            "A SyntaxError is always thrown"
        ],
        answer: "A TypeError is thrown"
    },
    {
        question: "What is the output of [1, 2] === [1, 2]?",
        options: ["true", "false", "undefined", "TypeError"],
        answer: "false"
    },
    {
        question: "Which operator is used to find the remainder?",
        options: ["/", "%", "//", "**"],
        answer: "%"
    },
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A function that remembers variables from its outer scope",
            "A function without parameters",
            "A function that executes only once",
            "A function that returns an object"
        ],
        answer: "A function that remembers variables from its outer scope"
    },
    {
        question: "What is the output of  typeof undefined?",
        options: ["null", "object", "undefined", "boolean"],
        answer: "undefined"
    },
    {
        question: "Which function converts a JSON string into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: "JSON.parse()"
    },
    {
        question: "What does the setTimeout() function do?",
        options: [
            "Executes a callback after a specified delay",
            "Executes a callback repeatedly",
            "Stops JavaScript execution permanently",
            "Executes code immediately"
        ],
        answer: "Executes a callback after a specified delay"
    },
    {
        question: "What is the output of the following code?\n\nconsole.log(0 || 100);",
        options: ["0", "100", "true", "undefined"],
        answer: "100"
    }
];

let currentQuestion=0; // current question value
let timeLeft=30; // timer value
let score=0; // current score
let timeInterval;
let questionElement=document.querySelector('.question');
let optionsElement=document.querySelector('.options');
let resultElement=document.getElementById('result');
let timerElement=document.getElementById('time')
let restart=document.querySelector('.restart-btn');

let next=document.querySelector('.next');
next.addEventListener('click', nextQuestion);
// function to load question

// document.body.addEventListener('load', loadQuestion())
function loadQuestion(){
    if(currentQuestion  >= quizQuestions.length){
        endQuiz();
        return;
    }
    clearInterval(timeInterval);
    timeLeft=30; // reset for every question
    timerElement.textContent=timeLeft;
    startTimer();
    let question=quizQuestions[currentQuestion]
    questionElement.innerText=question.question;
    optionsElement.innerHTML=''; // clear previous options

    question.options.forEach((option,index) => {
        const label=document.createElement('label');
        label.innerHTML =  `<input type="radio" name="curroption" value="${index}" >
                            ${option}`;
        optionsElement.appendChild(label);
    });
}

function checkAnswer(selected){
    if(selected === quizQuestions[currentQuestion].answer){
        score++;
    }
}

function nextQuestion(){
    const selectedOption=document.querySelector('input[name="curroption"]:checked');
    if(selectedOption){
        const selectedIndex=Number(selectedOption.value);
        const selectedAnswer=quizQuestions[currentQuestion].options[selectedIndex];
        checkAnswer(selectedAnswer);
    }
    
    currentQuestion++;
    loadQuestion();
}

function startTimer(){
    timeInterval=setInterval(() => {
        timeLeft--;
        timerElement.innerText=timeLeft;
        if(timeLeft<=0){
            clearInterval(timeInterval);
            // endQuiz();
            nextQuestion();
        }
    }, 1000)
}

// end quiz when all the questions answeered
function endQuiz(){
    clearInterval(timeInterval);
    questionElement.style.display ='none';
    optionsElement.style.display='none';
    timerElement.style.display='none';
    resultElement.style.display='block';
    resultElement.textContent = `Total Score :${score}/${quizQuestions.length}`
    restart.style.display='block';
}

function restartQuiz(){
    currentQuestion=0;
    timeLeft=30;
    score=0;
    questionElement.style.display='block'
    optionsElement.style.display='flex'
    restart.style.display='none'
    resultElement.style.display='none';
    loadQuestion();
}

restart.addEventListener('click', restartQuiz);
loadQuestion();