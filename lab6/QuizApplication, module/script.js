// Questions Array
let questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used to style a webpage?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        question: "Which tag is used to create a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: "<p>"
    },
    {
        question: "Which language makes a webpage interactive?",
        options: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    }
];

// Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let timeLeft = 15;
let timer;

// Shuffle Questions
function shuffleQuestions() {
    questions.sort(() => Math.random() - 0.5);
}

// Start Timer
function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("timer").innerHTML =
        "Time Left: " + timeLeft + " seconds";

    timer = setInterval(function() {
        timeLeft--;

        document.getElementById("timer").innerHTML =
            "Time Left: " + timeLeft + " seconds";

        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById("feedback").innerHTML =
                "Time is up!";
            document.getElementById("submitBtn").disabled = true;
            document.getElementById("nextBtn").disabled = false;
        }
    }, 1000);
}

// Display Question
function displayQuestion() {
    selectedAnswer = "";

    document.getElementById("feedback").innerHTML = "";
    document.getElementById("submitBtn").disabled = false;
    document.getElementById("nextBtn").disabled = true;

    let q = questions[currentQuestion];

    document.getElementById("question").innerHTML =
        (currentQuestion + 1) + ". " + q.question;

    let optionsHTML = "";

    q.options.forEach(function(option) {
        optionsHTML +=
            '<button onclick="selectAnswer(this)">' +
            option +
            '</button>';
    });

    document.getElementById("options").innerHTML = optionsHTML;

    startTimer();
}

// Select Answer
function selectAnswer(button) {
    selectedAnswer = button.innerHTML;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach(function(btn) {
        btn.style.backgroundColor = "white";
    });

    button.style.backgroundColor = "#aed6f1";
}

// Check Answer
function checkAnswer() {
    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    clearInterval(timer);

    let correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
        document.getElementById("feedback").innerHTML =
            "Correct Answer!";
        document.getElementById("feedback").style.color = "green";
    } else {
        document.getElementById("feedback").innerHTML =
            "Incorrect! Correct answer: " + correctAnswer;
        document.getElementById("feedback").style.color = "red";
    }

    document.getElementById("score").innerHTML =
        "Your Score: " + score;

    document.getElementById("submitBtn").disabled = true;
    document.getElementById("nextBtn").disabled = false;
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        clearInterval(timer);

        document.getElementById("question").innerHTML =
            "Quiz Completed!";

        document.getElementById("options").innerHTML = "";

        document.getElementById("timer").innerHTML = "";

        document.getElementById("feedback").innerHTML =
            "You scored " + score + " out of " + questions.length;

        document.getElementById("submitBtn").style.display = "none";
        document.getElementById("nextBtn").style.display = "none";
    }
}

// Start Quiz
function startQuiz() {
    shuffleQuestions();
    currentQuestion = 0;
    score = 0;

    document.getElementById("score").innerHTML = "Your Score: 0";

    displayQuestion();
}

// Start the quiz
startQuiz();