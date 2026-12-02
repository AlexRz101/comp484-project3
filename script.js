const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

const passages = {
    standard: "The sun was shining as people walked through the park on a quiet Saturday morning. Some were jogging, others were walking their dogs.",

    advanced: "Although technological advancements have significantly accelerated communication, their widespread adoption has introduced increasingly complicated challenges concerning privacy and information security.",

    brainrot: "Bro really pulled up with the ultimate rizz, thinking he was the sigma skibidi rizzler of Ohio, hitting the 67 while mewing with maximum fanum tax energy. Truly a generational crashout, no cap, chat."
};

//Change passage based on difficulty
function changeText(difficulty) {
    document.querySelector("#origin-text p").innerHTML = passages[difficulty];
}

// Add leading zero to numbers 9 or below (purely for aesthetics):


// Run a standard minute/second/hundredths timer:


// Match the text entered with the provided text on the page:


// Start the timer:


// Reset everything:


// Event listeners for keyboard input and the reset button:
