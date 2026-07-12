// =============================
// CUSTOMIZE HERE
// =============================

const PASSWORD = "143";      // Change your password here
const NAME = "BLANK";          // Change to her name

// =============================

const passwordPage = document.getElementById("passwordPage");
const welcomePage = document.getElementById("welcomePage");
const questionPage = document.getElementById("questionPage");
const yesPage = document.getElementById("yesPage");

const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

const enterBtn = document.getElementById("enterBtn");
const continueBtn = document.getElementById("continueBtn");

const welcomeTitle = document.getElementById("welcomeTitle");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const noCounter = document.getElementById("noCounter");
const questionGif = document.getElementById("questionGif");

const heartsContainer = document.getElementById("heartsContainer");

// =============================

let noClicks = 0;
let yesScale = 1;

// =============================

function showPage(page){

    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });

    page.classList.add("active");

}

// =============================
// PASSWORD
// =============================

enterBtn.addEventListener("click",()=>{

    if(passwordInput.value === PASSWORD){

        welcomeTitle.innerHTML = `Welcome, ${NAME}! ❤️`;

        showPage(welcomePage);

    }

    else{

        passwordError.innerHTML = "❌ Wrong password! Try again.";

        passwordInput.value = "";

    }

});

passwordInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        enterBtn.click();
    }

});

// =============================
// CONTINUE
// =============================

continueBtn.addEventListener("click",()=>{

    showPage(questionPage);

});

// =============================
// YES BUTTON
// =============================

yesBtn.addEventListener("click",()=>{

    showPage(yesPage);

    createHearts();

});

// =============================
// NO BUTTON
// =============================

const messages=[

"🥺 Are you sure?",

"😢 Really sure?",

"💔 Please think again.",

"🥹 I promise I'll treat you well.",

"❤️ Looks like there's only one choice left."

];

noBtn.addEventListener("click",()=>{

    noClicks++;

    // YES grows
    yesScale += 0.25;

    yesBtn.style.transform = `scale(${yesScale})`;

    // Random movement
    const x=Math.random()*300-150;
    const y=Math.random()*160-80;

    noBtn.style.transform=`translate(${x}px,${y}px)`;

    // Message
    noCounter.innerHTML = messages[Math.min(noClicks-1,messages.length-1)];

    // Change GIFs
    if(noClicks==1){

        questionGif.src="Sad Beer Sticker by baobaonevertell.gif";

    }

    if(noClicks==3){

        questionGif.src="Scared Horror Sticker by baobaonevertell.gif";

    }

    if(noClicks>=5){

        noBtn.style.display="none";

        noCounter.innerHTML="❤️ There's only one button left. ❤️";

        questionGif.src="Happy In Love Sticker by baobaonevertell.gif";

    }

});

// =============================
// HEARTS
// =============================

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"%";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        heartsContainer.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    },200);

}