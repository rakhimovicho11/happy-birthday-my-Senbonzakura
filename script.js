/* =========================================================
   Dilya's Journey
   script.js
========================================================= */

/* =========================================================
   SCREENS
========================================================= */

const screens = document.querySelectorAll(".screen");

function showScreen(id){

    screens.forEach(screen=>{

        screen.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");

}

/* =========================================================
   ELEMENTS
========================================================= */

const startButton=document.getElementById("startButton");
const verificationButton=document.getElementById("verificationButton");
const cakeButton=document.getElementById("cakeButton");
const letterButton=document.getElementById("letterButton");
const continueMemories=document.getElementById("continueMemories");

const bgMusic=document.getElementById("bgMusic");

const questionTitle=document.getElementById("questionTitle");
const answers=document.getElementById("answers");
const hint=document.getElementById("hint");
const counter=document.getElementById("questionCounter");

const achievement=document.getElementById("achievement");
const achievementText=document.getElementById("achievementText");

const rizli=document.getElementById("quizGif");

/* =========================================================
   MUSIC
========================================================= */

let musicStarted=false;

function startMusic(){

    if(musicStarted) return;

    musicStarted=true;

    bgMusic.volume=0;

    bgMusic.play();

    let volume=0;

    const fade=setInterval(()=>{

        volume+=0.02;

        bgMusic.volume=volume;

        if(volume>=0.45){

            clearInterval(fade);

        }

    },100);

}

/* =========================================================
   BUTTONS
========================================================= */

startButton.onclick=()=>{

    startMusic();

    showScreen("verification");

};

verificationButton.onclick=()=>{

    showScreen("quiz");

    loadQuestion();

};

cakeButton.onclick=()=>{

    showScreen("letter");

};

letterButton.onclick=()=>{

    showScreen("memories");

};

continueMemories.onclick=()=>{

    showScreen("final");

};

/* =========================================================
   QUESTIONS
========================================================= */

let currentQuestion=0;
let wrongAnswers=0;

const questions=[

{

title:"Which city connected us?",

answers:[
"Sumeru",
"Fontaine",
"Syrdarya",
"Mondstadt"
],

correct:2,

hint:"It's definitely not in Teyvat.",

achievement:"Citizen of Syrdarya"

},

{

title:"Who is the Genshin's worst player?",

answers:[
"Лахих",
"Дилихода"
],

correct:0,

hint:"Think about who constantly asks questions.",

achievement:"Professional Noob"

},

{

title:"Which restaurant still doesn't exist?",

answers:[
"LOOOK",
"Aranara Restaurant",
"Mazzali"
],

correct:1,

hint:"We've talked about it many times 😂",

achievement:"Restaurant Hunter"

},

{

title:"Who keeps explaining Genshin?",

answers:[
"Oblzdrav",
"Ventilyator"
],

correct:0,

hint:"One of us has endless patience.",

achievement:"Teacher"

},

{

title:"Who's slower?",

answers:[
"Turtle",
"Ergashev Arkadiy"
],

correct:1,

hint:"Be honest 😂",

achievement:"Self Awareness"

}

];

/* =========================================================
   LOAD QUESTION
========================================================= */

function loadQuestion(){

    wrongAnswers=0;

    const q=questions[currentQuestion];

    counter.innerHTML=`FILE 00${currentQuestion+1}`;

    questionTitle.innerHTML=q.title;

    hint.innerHTML="";

    answers.innerHTML="";

    q.answers.forEach((answer,index)=>{

        const button=document.createElement("button");

        button.className="answer";

        button.innerHTML=answer;

        button.onclick=()=>checkAnswer(index);

        answers.appendChild(button);

    });

}

/* =========================================================
   CHECK ANSWER
========================================================= */

function checkAnswer(index){

    const q=questions[currentQuestion];

    if(index===q.correct){

        unlockAchievement(q.achievement);

        currentQuestion++;

        if(currentQuestion>=questions.length){

            showScreen("cake");

            return;

        }

        loadQuestion();

    }

    else{

        wrongAnswers++;

        rizli.src="wriothesley.webp";

        setTimeout(()=>{

            rizli.src="lohen.webp";

        },1200);

        if(wrongAnswers>=3){

            hint.innerHTML=q.hint;

        }

    }

}

/* =========================================================
   ACHIEVEMENTS
========================================================= */

function unlockAchievement(text){

    achievementText.innerHTML=text;

    achievement.style.right="30px";

    setTimeout(()=>{

        achievement.style.right="-350px";

    },2500);

}

/* =========================================================
   STARS
========================================================= */

const stars=document.getElementById("stars");

for(let i=0;i<300;i++){

    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*5+"s";
    star.style.animationDuration=(2+Math.random()*4)+"s";

    stars.appendChild(star);

}

/* =========================================================
   METEORS
========================================================= */

function createMeteor(){

    const meteor=document.createElement("div");

    meteor.className="comet";

    meteor.style.left=Math.random()*window.innerWidth+"px";
    meteor.style.top=Math.random()*250+"px";

    document.body.appendChild(meteor);

    setTimeout(()=>{

        meteor.remove();

    },1800);

}

setInterval(()=>{

    createMeteor();

},5000);