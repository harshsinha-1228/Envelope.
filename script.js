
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

// Final button
document.getElementById("goingButton").addEventListener("click", () => {
    document.getElementById("lastMessage").style.display = "block";
});
