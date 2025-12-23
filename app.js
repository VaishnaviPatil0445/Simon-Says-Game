let gameSeq = [];
let userSeq = [];
let btns = ["red","yellow","green","purple"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(started == false) {
        console.log("Game is Started");
        started = true;

        levelUp();
    }
    
})

function levelUp() {
    userSeq = [];
    level ++;
    h2.innerText= `Level ${level}`;

    let randIdx = Math.floor(Math.random()*btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    },250);
}

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    },250);
}

function checkAns() {
    let idx = userSeq.length - 1;
    let highScore = 0;

    let h3 = document.querySelector("h3");

    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            highScore++;
            setTimeout(levelUp(),1000);
        }
        
        
    } else {
        if(level > highScore) {
            highScore = level;
            h3.innerText=`High Score: ${highScore}`
        }
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
        let wrong = document.querySelector("body");
        wrong.style.backgroundColor = "red";
        setTimeout(function() {
            wrong.style.backgroundColor = "white";
        },150 )
        reset();
    }
    console.log(highScore);
}

function btnPress() {
    //console.log(this);
     let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor)
    checkAns();
}


let allBtns = document.querySelectorAll(".box");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress)
}

function reset () {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}