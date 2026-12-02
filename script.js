let page = 1;
let noCount = 0;

const messages = [
    {
        title: "💌 Hey...",
        text: "I want to tell you something."
    },
    {
        title: "😊",
        text: "There is something I wanted to say for a while."
    },
    {
        title: "✨",
        text: "You became someone very special."
    },
    {
        title: "❤️",
        text: "Can I tell you what's in my heart?"
    }
];

function renderPage(title, text, buttonText) {
    document.getElementById("content").innerHTML = `
        <h1>${title}</h1>
        <p>${text}</p>
        <button id="nextBtn">${buttonText}</button>
    `;

    document
        .getElementById("nextBtn")
        .addEventListener("click", nextPage);
}

function nextPage() {

    page++;

    if(page < 5){

        renderPage(
            messages[page-1].title,
            messages[page-1].text,
            page === 4 ? "Tell Me ❤️" : "Next ❤️"
        );

    } else {

        showProposal();
    }
}

function showProposal(){

    document.getElementById("content").innerHTML = `
        <h1>❤️</h1>
        <p>I like you a lot...</p>

        <div style="position:relative;height:220px;">

            <button id="yesBtn">
                Yes ❤️
            </button>

            <button id="noBtn" style="position:absolute;">
                No 😒
            </button>

        </div>

        <h3 id="funnyText"></h3>
    `;

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    yesBtn.addEventListener("click", accepted);

    function moveNoButton(){

        noCount++;

        const maxX = window.innerWidth - 160;
        const maxY = window.innerHeight - 150;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        yesBtn.style.transform =
            `scale(${1 + noCount * 0.15})`;

        const funnyText =
        document.getElementById("funnyText");

        if(noCount === 1)
            funnyText.innerHTML = "🥺 Are you sure?";

        else if(noCount === 2)
            funnyText.innerHTML = "❤️ Think again...";

        else if(noCount === 3)
            funnyText.innerHTML = "😭 Please...";

        else if(noCount === 4)
            funnyText.innerHTML = "😂 Nice try!";

        else if(noCount === 5)
            funnyText.innerHTML = "💖 You can't catch me!";

        else
            funnyText.innerHTML =
            "🤭 Just press YES already!";
    }

    noBtn.addEventListener(
        "mouseover",
        moveNoButton
    );

    noBtn.addEventListener(
        "touchstart",
        (e)=>{
            e.preventDefault();
            moveNoButton();
        }
    );

    noBtn.addEventListener(
        "click",
        (e)=>{
            e.preventDefault();
            moveNoButton();
        }
    );
}

function accepted(){

    document.getElementById("content").innerHTML = `
        <h1>🎉❤️</h1>

        <h2>I knew it 😎</h2>

        <p>
            You just made my day ❤️
        </p>

        <p style="font-size:40px;">
            💖 💕 💗 💘 💝
        </p>
    `;
}

window.onload = function(){

    renderPage(
        messages[0].title,
        messages[0].text,
        "Continue ❤️"
    );

};
