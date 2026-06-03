const questions = [
{
    question: "What is the capital of Nigeria?",
    options: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
    answer: "Abuja"
},
{
    question: "Which river is the longest in Nigeria?",
    options: ["River Benue", "River Niger", "Ogun River", "Cross River"],
    answer: "River Niger"
},
{
    question: "Nigeria gained independence in?",
    options: ["1960", "1958", "1963", "1970"],
    answer: "1960"
},
{
    question: "Which ethnic group is predominantly found in the South-West?",
    options: ["Hausa", "Igbo", "Yoruba", "Tiv"],
    answer: "Yoruba"
},
{
    question: "Which city is known as the Coal City?",
    options: ["Enugu", "Jos", "Kaduna", "Ibadan"],
    answer: "Enugu"
},
{
    question: "What are Nigeria's national colors?",
    options: [
        "Green and White",
        "Red and White",
        "Blue and White",
        "Green and Gold"
    ],
    answer: "Green and White"
},
{
    question: "Which state hosts Zuma Rock?",
    options: [
        "Niger State",
        "Kaduna State",
        "Kogi State",
        "Plateau State"
    ],
    answer: "Niger State"
},
{
    question: "Which language is the most widely spoken in Nigeria?",
    options: ["Yoruba", "Hausa", "Igbo", "Fulfulde"],
    answer: "Hausa"
},
{
    question: "Which Nigerian author wrote 'Things Fall Apart'?",
    options: [
        "Wole Soyinka",
        "Chinua Achebe",
        "Ben Okri",
        "Cyprian Ekwensi"
    ],
    answer: "Chinua Achebe"
},
{
    question: "How many states are in Nigeria?",
    options: ["36", "30", "40", "38"],
    answer: "36"
}
];

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const questionNumberEl = document.getElementById("question-number");

const finalScoreEl = document.getElementById("final-score");
const highScoreEl = document.getElementById("high-score");

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);

    timeLeft = 30;
    timerEl.textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft === 0) {
            nextQuestion();
        }
    }, 1000);

    const current = questions[currentQuestion];

    questionNumberEl.textContent = currentQuestion + 1;
    questionEl.textContent = current.question;

    optionsEl.innerHTML = "";

    current.options.forEach(option => {
        const btn = document.createElement("button");

        btn.textContent = option;
        btn.classList.add("option-btn");

        btn.addEventListener("click", () => {
            if (option === current.answer) {
                score++;
                scoreEl.textContent = score;
            }

            nextQuestion();
        });

        optionsEl.appendChild(btn);
    });
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScoreEl.textContent =
        `${score} / ${questions.length}`;

    let highScore =
        localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }

    highScoreEl.textContent = highScore;
}