
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// SAFE LOGIN DEMO WARNING
document.getElementById("revealBtn").addEventListener("click", () => {
    document.getElementById("demoResult").textContent =
        "Warning signs: Verify the domain, avoid unfamiliar login pages, and never share passwords or OTPs.";
});

// SECURITY CHECKLIST PROGRESS
const checkboxes = document.querySelectorAll(
    '.tips-box input[type="checkbox"]'
);

checkboxes.forEach(box => {
    box.addEventListener("change", updateProgress);
});

function updateProgress() {
    const completed = [...checkboxes].filter(
        box => box.checked
    ).length;

    const percentage = (completed / checkboxes.length) * 100;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        `${completed} of ${checkboxes.length} safety practices completed.`;
}

// PHISHING AWARENESS QUIZ
const questions = [
    {
        question: "1. What is phishing?",
        options: [
            "A computer programming language",
            "A cyber attack used to steal information",
            "A computer hardware component",
            "An antivirus application"
        ],
        answer: 1,
        explanation: "Phishing is a cyber attack that tricks people into revealing sensitive information."
    },
    {
        question: "2. Which is a common sign of a phishing email?",
        options: [
            "Urgent requests and suspicious links",
            "An expected message from a verified contact",
            "A normal email notification",
            "A saved document"
        ],
        answer: 0,
        explanation: "Urgent language and unexpected links are common phishing warning signs."
    },
    {
        question: "3. What should you do if you receive a suspicious link?",
        options: [
            "Click immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        answer: 2,
        explanation: "Never open suspicious links. Verify the message through a trusted channel."
    },
    {
        question: "4. What is Smishing?",
        options: [
            "Phishing through SMS messages",
            "Phishing through phone calls",
            "A computer virus",
            "A password manager"
        ],
        answer: 0,
        explanation: "Smishing is phishing carried out through SMS or text messages."
    },
    {
        question: "5. Which practice improves account security?",
        options: [
            "Using the same password everywhere",
            "Sharing OTPs",
            "Disabling security updates",
            "Enabling Multi-Factor Authentication"
        ],
        answer: 3,
        explanation: "Multi-Factor Authentication adds another layer of account protection."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextBtn");

function loadQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("quizProgress").style.width =
        (currentQuestion / questions.length * 100) + "%";

    questionElement.textContent = current.question;

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextButton.disabled = true;
    nextButton.style.display = "inline-block";
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Result"
            : "Next Question →";

    document.getElementById("result").textContent = "";

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const current = questions[currentQuestion];
    const buttons = optionsElement.querySelectorAll(".answer");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === current.answer) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            selectedIndex !== current.answer
        ) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === current.answer) {
        score++;

        feedbackElement.textContent =
            "Correct answer! " + current.explanation;
    } else {
        feedbackElement.textContent =
            "Incorrect answer. " + current.explanation;
    }

    document.getElementById("score").textContent =
        `Score: ${score}`;

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Quiz Completed!";

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    document.getElementById("quizProgress").style.width = "100%";

    document.getElementById("questionNumber").textContent =
        "FINAL RESULT";

    nextButton.style.display = "none";

    let message = "";

    if (score === 5) {
        message = "Excellent! You have strong phishing awareness.";
    } else if (score >= 3) {
        message = "Good job! Keep improving your security knowledge.";
    } else {
        message = "Keep learning! Review the lessons and try again.";
    }

    document.getElementById("result").innerHTML =
        `<h2>${score} / ${questions.length}</h2>
         <p>${message}</p>`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

document.getElementById("restartBtn").addEventListener(
    "click",
    restartQuiz
);

// INITIALIZE QUIZ
loadQuestion();
