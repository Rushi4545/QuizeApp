const quizData = [
  { question: "What does HTML stand for?", answers: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correct: 0 },
  { question: "Which language is used for styling web pages?", answers: ["HTML", "CSS", "Python"], correct: 1 },
  { question: "Inside which HTML element do we put JavaScript?", answers: ["<js>", "<script>", "<javascript>"], correct: 1 },
  { question: "Which company developed JavaScript?", answers: ["Netscape", "Microsoft", "Sun Microsystems"], correct: 0 },
  { question: "Which of the following is NOT a programming language?", answers: ["Python", "HTML", "C++"], correct: 1 },
  { question: "Which symbol is used for comments in JavaScript?", answers: ["//", "<!-- -->", "#"], correct: 0 },
  { question: "CSS stands for?", answers: ["Cascading Style Sheets", "Creative Style Syntax", "Colorful Style System"], correct: 0 },
  { question: "Which HTML tag is used to define an internal style sheet?", answers: ["<css>", "<style>", "<script>"], correct: 1 },
  { question: "Which JavaScript method is used to write into an alert box?", answers: ["alert()", "msg()", "prompt()"], correct: 0 },
  { question: "Which operator is used to assign a value in JavaScript?", answers: ["=", "==", "==="], correct: 0 },

  // New Questions
  { question: "Which HTML attribute is used to define inline styles?", answers: ["class", "style", "font"], correct: 1 },
  { question: "Which property is used to change the background color in CSS?", answers: ["color", "background-color", "bgcolor"], correct: 1 },
  { question: "Which HTML tag is used to create a hyperlink?", answers: ["<a>", "<link>", "<href>"], correct: 0 },
  { question: "What is the default position of an HTML element?", answers: ["absolute", "fixed", "static"], correct: 2 },
  { question: "Which CSS property controls text size?", answers: ["font-size", "text-style", "size"], correct: 0 },
  { question: "How do you write 'Hello World' in an alert box?", answers: ["alert('Hello World');", "msg('Hello World');", "prompt('Hello World');"], correct: 0 },
  { question: "Which symbol is used for strict equality in JavaScript?", answers: ["=", "==", "==="], correct: 2 },
  { question: "Which HTML tag is used to display images?", answers: ["<picture>", "<img>", "<image>"], correct: 1 },
  { question: "How do you call a function in JavaScript?", answers: ["call function()", "function.myFunc()", "myFunc()"], correct: 2 },
  { question: "Which method removes the last element from an array?", answers: ["pop()", "shift()", "remove()"], correct: 0 },

  { question: "Which HTML tag is used for the largest heading?", answers: ["<heading>", "<h6>", "<h1>"], correct: 2 },
  { question: "Which CSS property makes text bold?", answers: ["font-style", "font-weight", "text-style"], correct: 1 },
  { question: "Which method is used to add a new element at the end of an array?", answers: ["push()", "append()", "add()"], correct: 0 },
  { question: "Which function converts a string to lowercase in JavaScript?", answers: ["toLowerCase()", "toSmall()", "lower()"], correct: 0 },
  { question: "Which HTML tag is used for a line break?", answers: ["<lb>", "<br>", "<break>"], correct: 1 },
  { question: "Which CSS property sets the space between letters?", answers: ["line-height", "letter-spacing", "word-spacing"], correct: 1 },
  { question: "Which loop is guaranteed to run at least once?", answers: ["for loop", "while loop", "do...while loop"], correct: 2 },
  { question: "Which symbol is used for single-line comments in JavaScript?", answers: ["//", "/*", "#"], correct: 0 },
  { question: "Which property makes the text italic in CSS?", answers: ["font-weight", "font-style", "text-style"], correct: 1 },
  { question: "Which HTML tag is used to display a table?", answers: ["<table>", "<tab>", "<tbl>"], correct: 0 },

  { question: "Which CSS property is used to hide an element?", answers: ["display: none;", "visibility: hidden;", "Both"], correct: 2 },
  { question: "Which method adds an element to the beginning of an array?", answers: ["push()", "shift()", "unshift()"], correct: 2 },
  { question: "Which JavaScript keyword declares a variable?", answers: ["var", "let", "const"], correct: 0 },
  { question: "Which HTML tag is used to create a list?", answers: ["<list>", "<ul>", "<ol>"], correct: 1 },
  { question: "Which function returns the length of a string?", answers: ["size()", "length", "strlen()"], correct: 1 },
  { question: "Which CSS property controls the space inside an element?", answers: ["padding", "margin", "border"], correct: 0 },
  { question: "Which method is used to combine two arrays?", answers: ["concat()", "combine()", "merge()"], correct: 0 },
  { question: "Which tag is used for inserting a horizontal line?", answers: ["<line>", "<hr>", "<break>"], correct: 1 },
  { question: "Which keyword is used to stop a loop?", answers: ["exit", "stop", "break"], correct: 2 },
  { question: "Which CSS unit is relative to the root element?", answers: ["em", "rem", "%"], correct: 1 },

  { question: "Which event occurs when a user clicks on an element?", answers: ["onclick", "onhover", "onpress"], correct: 0 },
  { question: "Which method removes the first element from an array?", answers: ["pop()", "shift()", "slice()"], correct: 1 },
  { question: "Which HTML tag is used for an ordered list?", answers: ["<ul>", "<ol>", "<list>"], correct: 1 },
  { question: "Which CSS property sets the outer space of an element?", answers: ["padding", "margin", "spacing"], correct: 1 },
  { question: "Which function rounds a number to the nearest integer?", answers: ["Math.round()", "Math.floor()", "Math.ceil()"], correct: 0 },
  { question: "Which keyword is used to define a constant in JavaScript?", answers: ["let", "const", "static"], correct: 1 },
  { question: "Which HTML attribute specifies an image source?", answers: ["src", "alt", "href"], correct: 0 },
  { question: "Which method joins array elements into a string?", answers: ["concat()", "join()", "toString()"], correct: 1 },
  { question: "Which CSS property changes text color?", answers: ["font-color", "text-color", "color"], correct: 2 },
  { question: "Which HTML tag is used for inserting JavaScript?", answers: ["<js>", "<script>", "<code>"], correct: 1 },

  { question: "Which method returns the index of an element in an array?", answers: ["indexOf()", "findIndex()", "position()"], correct: 0 },
  { question: "Which CSS property sets the width of an element?", answers: ["width", "size", "element-width"], correct: 0 },
  { question: "Which operator is used for logical AND?", answers: ["&&", "||", "&"], correct: 0 },
  { question: "Which HTML tag is used for bold text?", answers: ["<b>", "<strong>", "Both"], correct: 2 },
  { question: "Which function generates a random number in JavaScript?", answers: ["Math.random()", "random()", "Number.random()"], correct: 0 },
  { question: "Which HTML tag defines a form?", answers: ["<form>", "<input>", "<fieldset>"], correct: 0 },
  { question: "Which CSS property controls the height of a line of text?", answers: ["line-height", "text-height", "font-height"], correct: 0 },
  { question: "Which keyword is used to skip one iteration in a loop?", answers: ["break", "skip", "continue"], correct: 2 },
  { question: "Which function converts JSON to an object?", answers: ["JSON.parse()", "JSON.stringify()", "JSON.convert()"], correct: 0 },
  { question: "Which attribute is used to provide alternative text for an image?", answers: ["title", "alt", "src"], correct: 1 },
];


let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const menuEl = document.getElementById("question-menu");

// Load Menu
function loadMenu() {
  menuEl.innerHTML = "";
  quizData.forEach((q, index) => {
    const btn = document.createElement("button");
    btn.textContent = "Q" + (index + 1);
    btn.onclick = () => jumpToQuestion(index);
    if (index === currentQuestion) btn.classList.add("active");
    menuEl.appendChild(btn);
  });
}

// Load Question
function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("div");
    btn.textContent = answer;
    btn.classList.add("answer");
    btn.onclick = () => selectAnswer(index);
    answersEl.appendChild(btn);
  });

  loadMenu(); // update menu highlight
}

// Select Answer
function selectAnswer(index) {
  const q = quizData[currentQuestion];
  const answerBtns = document.querySelectorAll(".answer");

  answerBtns.forEach((btn, i) => {
    if (i === q.correct) {
      btn.classList.add("correct");
    } else if (i === index) {
      btn.classList.add("wrong");
    }
    btn.style.pointerEvents = "none";
  });

  if (index === q.correct) {
    score++;
  }
}

// Next Button
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Jump to Question
function jumpToQuestion(index) {
  currentQuestion = index;
  loadQuestion();
}

// Show Result
function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `<h2>Your Score: ${score}/${quizData.length}</h2>`;
}

loadQuestion();