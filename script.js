
/* =========================================
   1. GET HTML ELEMENTS
========================================= */

// Website pages
const landingPage = document.getElementById("landingPage");
const messagePage = document.getElementById("messagePage");
const comedyPage = document.getElementById("comedyPage");
const transitionPage = document.getElementById("transitionPage");
const finalPage = document.getElementById("finalPage");

// Gift elements
const giftButton = document.getElementById("giftButton");
const gift = document.getElementById("gift");
const clickHint = document.getElementById("clickHint");

// Message buttons
const startComedy = document.getElementById("startComedy");
const nextJoke = document.getElementById("nextJoke");
const finalPageButton = document.getElementById("finalPageButton");

// Comedy elements
const jokeEmoji = document.getElementById("jokeEmoji");
const jokeText = document.getElementById("jokeText");
const jokeCounter = document.getElementById("jokeCounter");
const progressFill = document.getElementById("progressFill");

// Final interaction elements
const replyButton = document.getElementById("replyButton");
const replyArea = document.getElementById("replyArea");
const examReply = document.getElementById("examReply");
const copyReply = document.getElementById("copyReply");
const copyStatus = document.getElementById("copyStatus");


/* =========================================
   2. COMEDY MESSAGES
========================================= */

// These messages appear one by one in this order.

const jokes = [
    {
        emoji: "😂",
        text: "Meow, if overthinking was an exam, you'd already have a gold medal."
    },

    {
        emoji: "😭",
        text: "I hope your question paper is easier than understanding your mood."
    },


    {
        emoji: "🤨",
        text: "Dear examiner, please give my Meow easy questions. Thank you. Regards, a concerned person."
    },

    {
        emoji: "💀",
        text: "Your brain tomorrow: 404 — Stress Not Found."
    },

    {
        emoji: "😤",
        text: "Meow, don't fight with the question paper. Just answer it peacefully."
    },

    {
        emoji: "🤣",
        text: "If the answer isn't coming, just stare at the question confidently. Maybe it'll get scared because many people say you're daravni. 😂😭"
    }
];


/* =========================================
   3. VARIABLES
========================================= */

let giftOpened = false;
let currentJoke = 0;


/* =========================================
   4. PAGE NAVIGATION FUNCTION
========================================= */

// This function hides every page and shows
// only the page selected by the user.

function showPage(selectedPage) {

    const allPages = [
        landingPage,
        messagePage,
        comedyPage,
        transitionPage,
        finalPage
    ];

    allPages.forEach(function(page) {
        page.classList.add("hidden");
    });

    selectedPage.classList.remove("hidden");

    // Start the new page from the top.
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   5. OPEN THE GIFT
========================================= */

giftButton.addEventListener("click", function() {

    // Prevent opening the gift more than once.
    if (giftOpened) {
        return;
    }

    giftOpened = true;

    // Play the gift opening animation.
    gift.classList.add("opened");

    // Hide the clicking instruction.
    clickHint.style.display = "none";

    // Change the gift button appearance.
    giftButton.style.cursor = "default";

    // Open the next page after the animation.
    setTimeout(function() {

        showPage(messagePage);

    }, 900);

});


/* =========================================
   6. START THE COMEDY SECTION
========================================= */

startComedy.addEventListener("click", function() {

    // Start from the first joke.
    currentJoke = 0;

    showJoke();

    showPage(comedyPage);

});


/* =========================================
   7. DISPLAY THE CURRENT JOKE
========================================= */

function showJoke() {

    const joke = jokes[currentJoke];

    // Display the emoji and message.
    jokeEmoji.textContent = joke.emoji;
    jokeText.textContent = joke.text;

    // Display the message number.
    jokeCounter.textContent =
        "Surprise " + (currentJoke + 1) + " of " + jokes.length;

    // Update the progress bar.
    const progress = ((currentJoke + 1) / jokes.length) * 100;

    progressFill.style.width = progress + "%";

    // Restart the message animation.
    jokeText.classList.remove("joke-change");

    void jokeText.offsetWidth;

    jokeText.classList.add("joke-change");

}


/* =========================================
   8. NEXT SURPRISE BUTTON
========================================= */

nextJoke.addEventListener("click", function() {

    // Move to the next joke.
    currentJoke++;

    // Check whether all jokes are finished.
    if (currentJoke >= jokes.length) {

        showPage(transitionPage);

        return;
    }

    // Display the next joke.
    showJoke();

});


/* =========================================
   9. OPEN THE FINAL PAGE
========================================= */

finalPageButton.addEventListener("click", function() {

    showPage(finalPage);

});


/* =========================================
   10. EXAM REPLY INTERACTION
========================================= */

replyButton.addEventListener("click", function() {

    // Show the reply section.
    replyArea.classList.remove("hidden");

    // Hide the original button.
    replyButton.classList.add("hidden");

    // Bring the reply box into view.
    replyArea.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Focus on the text area.
    examReply.focus();

});


/* =========================================
   11. COPY EXAM REPLY
========================================= */

copyReply.addEventListener("click", async function() {

    const reply = examReply.value.trim();

    // Check whether she has written anything.
    if (reply === "") {

        copyStatus.textContent =
            "Meow, write something first! 🥺";

        return;
    }

    try {

        // Copy the written reply.
        await navigator.clipboard.writeText(reply);

        copyStatus.textContent =
            "Copied! Now send it to me! 💗";

    } catch (error) {

        // Fallback for browsers without clipboard access.
        examReply.select();

        const copied = document.execCommand("copy");

        if (copied) {

            copyStatus.textContent =
                "Copied! Now send it to me! 💗";

        } else {

            copyStatus.textContent =
                "Please select and copy your message manually. ❤️";

        }

    }

});
