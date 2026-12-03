const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
const difficultyButtons = document.querySelectorAll(".difficulty-buttons button");
const wpmDisplay = document.querySelector("#wpm");
const errorsDisplay = document.querySelector("#errors");
const scoresDisplay = document.querySelector("#scores");

let timerInterval = null;
let startTime = null;
let elapsedTime = 0;
let timerStarted = false;
let testCompleted = false;
let totalErrors = 0;
let previousLength = 0;
let currentDifficulty = "standard";

const passages = {
    standard: [
        "The sun was shining as people walked through the park on a quiet Saturday morning. Some were jogging, others were walking their dogs, and a few were simply enjoying the fresh air.",
        "Learning something new takes patience and consistency. Every small improvement brings you closer to your goal, even when progress seems slow. The important thing is to keep moving forward.",
        "Technology continues to change the way people communicate, work, and learn. Developing new skills and adapting to these changes can create opportunities for personal and professional growth.",
        "A successful routine does not happen overnight. It requires discipline, consistency, and the willingness to improve through small actions repeated every day.",
        "Reading regularly can improve vocabulary, strengthen concentration, and introduce new perspectives. Even a few minutes of reading each day can make a meaningful difference."
    ],

    advanced: [
        "Although technological advancements have significantly accelerated communication, their widespread adoption has introduced increasingly complicated challenges concerning privacy, reliability, and information security. Researchers must carefully evaluate enormous datasets and distinguish legitimate correlations from misleading patterns.",
        "The interconnected nature of modern infrastructure presents unprecedented challenges for engineers, particularly when designing systems that must remain resilient under unpredictable conditions. Consequently, meticulous planning and comprehensive testing are essential.",
        "Software development requires a systematic approach to identifying potential vulnerabilities, evaluating performance limitations, and maintaining reliable communication between interconnected services.",
        "As artificial intelligence becomes increasingly integrated into modern applications, developers must consider the ethical implications of automated decision-making and the importance of maintaining transparency.",
        "Cybersecurity professionals continuously analyze emerging threats, implement defensive strategies, and evaluate system architecture to reduce vulnerabilities across complex technological environments."
    ],

    brainrot: [
        "Bro really pulled up with the ultimate rizz, thinking he was the sigma skibidi rizzler of Ohio, hitting the 67 while mewing with maximum fanum tax energy. Truly a generational crashout, no cap, chat.",
        "The level 10 gyatt rizzler entered the function with immaculate aura, but immediately got fanum taxed by a suspicious Ohio NPC. Bro tried to looksmaxx, hit the griddy, and still got absolutely mogged. Chat, is this real?",
        "Bro was absolutely locked in until the NPC started speaking in ancient brainrot language. The aura disappeared, the rizz was gone, and the entire lobby witnessed a generational fumble.",
        "Chat, the sigma grindset was looking immaculate until bro got caught lacking in 4K. One suspicious side quest later and the entire operation was officially cooked.",
        "The ultimate skibidi warrior entered Ohio with maximum aura, but the fanum tax collector had other plans. Bro tried to escape, hit the griddy, and immediately lost all his rizz."
    ]
};

// Add leading zero to numbers 9 or below (purely for aesthetics):
function leadingZero(time) {
    return time <= 9 ? "0" + time : time;
}

// Run a standard minute/second/hundredths timer:
function runTimer() {
    if (startTime === null) return;

    elapsedTime = performance.now() - startTime;

    const totalHundredths = Math.floor(elapsedTime / 10);
    const hundredths = totalHundredths % 100;
    const totalSeconds = Math.floor(totalHundredths / 100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    theTimer.textContent =
        leadingZero(minutes) + ":" +
        leadingZero(seconds) + ":" +
        leadingZero(hundredths);

    // live WPM while typing, completeTest() does the final one
    const minutesElapsed = elapsedTime / 60000;

    if (!testCompleted && minutesElapsed > 0) {
        wpmDisplay.textContent = Math.round((testArea.value.length / 5) / minutesElapsed);
    }
}

// Match the text entered with the provided text on the page:
function checkText() {
    if (testCompleted) return;

    const typedText = testArea.value;
    const targetText = originText.textContent;

    let currentMismatches = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== targetText[i]) {
            currentMismatches++;
        }
    }

    errorsDisplay.textContent = totalErrors;

    if (typedText.length === 0) {
        testWrapper.style.borderColor = "grey";
    } else if (currentMismatches > 0) {
        testWrapper.style.borderColor = "orangered";
    } else {
        testWrapper.style.borderColor = "dodgerblue";
    }

    if (typedText === targetText) {
        completeTest();
    }
}

// Stop the timer, work out the final WPM and save the score:
function completeTest() {
    if (testCompleted || !timerStarted) return;

    testCompleted = true;

    clearInterval(timerInterval);

    elapsedTime = performance.now() - startTime;
    runTimer();

    const totalSeconds = elapsedTime / 1000;

    const wpm = totalSeconds > 0
        ? Math.round((originText.textContent.length / 5) / (totalSeconds / 60))
        : 0;

    wpmDisplay.textContent = wpm;

    testWrapper.style.borderColor = "green";
    testArea.disabled = true;

    saveScore(wpm);
}

// Top three scores (local storage):
function getScores() {
    try {
        return JSON.parse(localStorage.getItem("typingScores")) || [];
    } catch (error) {
        return [];
    }
}

function saveScore(wpm) {
    let scores = getScores();

    scores.push({
        wpm: wpm,
        difficulty: currentDifficulty,
        date: new Date().toLocaleDateString()
    });

    scores.sort((a, b) => b.wpm - a.wpm);
    scores = scores.slice(0, 3);

    localStorage.setItem("typingScores", JSON.stringify(scores));

    displayScores();
}

function displayScores() {
    const scores = getScores();

    scoresDisplay.innerHTML = "";

    if (scores.length === 0) {
        scoresDisplay.textContent = "No scores yet. Complete a test!";
        return;
    }

    scores.forEach((score, index) => {
        const scoreItem = document.createElement("p");

        scoreItem.textContent =
            `${index + 1}. ${score.wpm} WPM - ${score.difficulty}`;

        scoresDisplay.appendChild(scoreItem);
    });
}

// Start the timer:
function startTimer() {
    if (timerStarted || testCompleted) return;

    timerStarted = true;
    startTime = performance.now();

    timerInterval = setInterval(runTimer, 10);
}

// Pick a random passage for the current difficulty:
function getRandomPassage() {
    const options = passages[currentDifficulty];
    const randomIndex = Math.floor(Math.random() * options.length);

    return options[randomIndex];
}

// Reset everything:
function resetTest() {
    clearInterval(timerInterval);

    timerInterval = null;
    startTime = null;
    elapsedTime = 0;
    timerStarted = false;
    testCompleted = false;
    totalErrors = 0;
    previousLength = 0;

    originText.textContent = getRandomPassage();

    testArea.value = "";
    testArea.disabled = false;

    theTimer.textContent = "00:00:00";
    wpmDisplay.textContent = "0";
    errorsDisplay.textContent = "0";
    testWrapper.style.borderColor = "grey";

    testArea.focus();
}

// Switch difficulty (also starts a fresh test):
function changeText(difficulty) {
    if (!passages[difficulty]) return;

    currentDifficulty = difficulty;

    difficultyButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.difficulty === difficulty);
    });

    resetTest();
}

// Event listeners for keyboard input and the reset button:
testArea.addEventListener("input", () => {
    if (testCompleted) return;

    const maxLength = originText.textContent.length;

    if (testArea.value.length > maxLength) {
        testArea.value = testArea.value.slice(0, maxLength);
    }

    // only count newly typed characters, not deletions
    for (let i = previousLength; i < testArea.value.length; i++) {
        if (testArea.value[i] !== originText.textContent[i]) {
            totalErrors++;
        }
    }
    previousLength = testArea.value.length;

    if (testArea.value.length > 0 && !timerStarted) {
        startTimer();
    }

    checkText();
});

testArea.addEventListener("paste", (event) => event.preventDefault());

resetButton.addEventListener("click", resetTest);

difficultyButtons.forEach((button) => {
    button.addEventListener("click", () => changeText(button.dataset.difficulty));
});

resetTest();
displayScores();