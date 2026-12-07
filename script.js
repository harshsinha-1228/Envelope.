
const screens = document.querySelectorAll(".screen");

function showScreen(screenNumber) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + screenNumber)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Screen 1 → Screen 2
document.getElementById("knockButton").addEventListener("click", () => {
    showScreen(2);
});

// Screen 2 → Screen 3
document.getElementById("youButton").addEventListener("click", () => {
    showScreen(3);
});

// Screen 3 → Screen 4
document.getElementById("sorryButton").addEventListener("click", () => {
    showScreen(4);
});

// Screen 4 → Screen 5
document.getElementById("yesButton").addEventListener("click", () => {
    showScreen(5);
});

// Screen 5 → Screen 6
document.getElementById("understoodButton").addEventListener("click", () => {
    showScreen(6);
});

// The OKAY NOT button runs away
const noButton = document.getElementById("noButton");
const choiceArea = document.getElementById("choiceArea");

function moveNoButton() {
    const areaWidth = choiceArea.clientWidth;
    const areaHeight = choiceArea.clientHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = Math.max(0, areaWidth - buttonWidth);
    const maxY = Math.max(0, areaHeight - buttonHeight);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "absolute";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
}

noButton.addEventListener("pointerenter", moveNoButton);

noButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    moveNoButton();
});

noButton.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton();
});

// Final button
document.getElementById("goingButton").addEventListener("click", () => {
    document.getElementById("lastMessage").style.display = "block";
});
