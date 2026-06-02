const category = document.querySelector("#category");
const difficulty = document.querySelector("#difficulty");
const startBtn = document.querySelector("#startQuiz");

const questionEl = document.querySelector(".question");
const optionsEl = document.querySelector(".options");
const nextBtn = document.querySelector(".btn");
const scoreEl = document.querySelector(".score");
const questionNumberEl = document.querySelector(".question-number");
const progressBar = document.querySelector(".progress-bar");
const timerEl = document.querySelector(".timer");

const themeBtn = document.querySelector("#themeBtn");
const highScoreEl = document.querySelector("#highScore");

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let reviewAnswers = [];

let timer;
let timeLeft = 30;

let highScore = Number(localStorage.getItem("highScore")) || 0;

highScoreEl.textContent = `High Score: ${highScore}`;

document.querySelector(".quiz-container").style.display = "none";

function decodeHTML(str) {
    const txt = document.createElement("textarea");
    txt.innerHTML = str;
    return txt.value;
}

function getTimer() {
    const diff = difficulty.value;

    if (diff === "easy") return 30;
    if (diff === "medium") return 20;

    return 10;
}

async function fetchQuestions() {
    try {
        const url = `https://opentdb.com/api.php?amount=10&category=${category.value}&difficulty=${difficulty.value}&type=multiple`;

        const res = await fetch(url);

        const data = await res.json();

        questions = data.results;

        questions.sort(() => Math.random() - 0.5);

        localStorage.setItem("questions", JSON.stringify(questions));

        localStorage.setItem("currentQuestion", 0);

        localStorage.setItem("score", 0);

        currentQuestion = 0;
        score = 0;

        renderQuestion();
    } catch (err) {
        const saved = localStorage.getItem("questions");

        if (saved) {
            questions = JSON.parse(saved);

            renderQuestion();
        }

        console.log(err);
    }
}

function startTimer() {
    clearInterval(timer);

    timeLeft = getTimer();

    timerEl.textContent = `⏱ ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;

        timerEl.textContent = `⏱ ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);

            nextQuestion();
        }
    }, 1000);
}

function renderQuestion() {
    startTimer();

    selectedAnswer = null;

    const q = questions[currentQuestion];

    questionEl.textContent = decodeHTML(q.question);

    questionNumberEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreEl.textContent = `Score: ${score}`;

    progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    const options = [...q.incorrect_answers, q.correct_answer];

    options.sort(() => Math.random() - 0.5);

    optionsEl.innerHTML = "";

    options.forEach(option => {
        const div = document.createElement("div");

        div.classList.add("option");

        div.textContent = decodeHTML(option);

        div.addEventListener("click", () => {
            if (selectedAnswer) return;

            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(opt => {
                opt.style.pointerEvents = "none";
            });

            if (option === q.correct_answer) {
                score++;

                div.style.borderColor = "lime";
            } else {
                div.style.borderColor = "red";

                document.querySelectorAll(".option").forEach(opt => {
                    if (opt.textContent === decodeHTML(q.correct_answer)) {
                        opt.style.borderColor = "lime";
                    }
                });
            }

            reviewAnswers.push({
                question: decodeHTML(q.question),

                selected: decodeHTML(option),

                correct: decodeHTML(q.correct_answer)
            });

            scoreEl.textContent = `Score: ${score}`;

            localStorage.setItem("score", score);
        });

        optionsEl.appendChild(div);
    });
}

function nextQuestion() {
    clearInterval(timer);

    currentQuestion++;

    localStorage.setItem("currentQuestion", currentQuestion);

    if (currentQuestion >= questions.length) {
        showResult();

        return;
    }

    renderQuestion();
}

function showResult() {
    if (score > highScore) {
        highScore = score;

        localStorage.setItem("highScore", highScore);
    }

    highScoreEl.textContent = `High Score: ${highScore}`;

    let reviewHTML = "";

    reviewAnswers.forEach(item => {
        reviewHTML += `
        <div style="margin:20px 0;">
            <h3>${item.question}</h3>
            <p>Your Answer:
            ${item.selected}</p>

            <p>Correct Answer:
            ${item.correct}</p>
        </div>
        `;
    });

    document.querySelector(".quiz-container").innerHTML = `
    <h1>🎉 Quiz Finished</h1>
    <h2>Final Score: ${score}/${questions.length}</h2>
    <h3>High Score: ${highScore}</h3>

    <button id="restartBtn">
        Restart Quiz
    </button>

    <hr>

    <h2>Review Answers</h2>

    ${reviewHTML}
`;

    document.querySelector("#restartBtn").addEventListener("click", () => {
        localStorage.removeItem("questions");

        localStorage.removeItem("score");

        localStorage.removeItem("currentQuestion");

        location.reload();
    });
}

nextBtn.addEventListener("click", nextQuestion);

startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";

    category.style.display = "none";

    difficulty.style.display = "none";

    document.querySelector(".quiz-container").style.display = "block";

    fetchQuestions();
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    localStorage.setItem("theme", document.body.classList.contains("dark"));
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}
