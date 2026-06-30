const title=document.getElementById("title");
const subtitle=document.getElementById("subtitle");

const heading="To My Baby Girl ❤️";
const message="Tap the button below to open your little surprise... 🥹";

let i=0;
let j=0;

function typeTitle(){

if(i<heading.length){

title.innerHTML+=heading.charAt(i);

i++;

setTimeout(typeTitle,80);

}else{

typeMessage();

}

}

function typeMessage(){

if(j<message.length){

subtitle.innerHTML+=message.charAt(j);

j++;

setTimeout(typeMessage,40);

}

}

typeTitle();
const hearts=document.getElementById("hearts");
let finalMode = false;

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(5+Math.random()*5)+"s";

if(finalMode){

    heart.style.fontSize=(28+Math.random()*20)+"px";

}else{

    heart.style.fontSize=(16+Math.random()*18)+"px";

}

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,350);
const openBtn=document.getElementById("openBtn");
const envelope=document.getElementById("envelope");
const card=document.querySelector(".glass-card");

openBtn.onclick=function(){

openBtn.innerHTML="💖 Opening...";

envelope.classList.add("opening");

setTimeout(()=>{

card.classList.add("fadeOut");

},700);

setTimeout(()=>{

card.style.display="none";

startStory();

},1400);

}
const story=document.getElementById("story");
const storyTitle=document.getElementById("storyTitle");
const storyText=document.getElementById("storyText");
const choiceButtons=document.getElementById("choiceButtons");

setTimeout(()=>{},0);

function typeWriter(element,text,speed,callback){

element.innerHTML="";

let i=0;

function write(){

if(i<text.length){

element.innerHTML+=text.charAt(i);

i++;

setTimeout(write,speed);

}else if(callback){

callback();

}

}

write();

}

function startStory(){

story.style.display="flex";
story.classList.remove("fadeOut");
story.classList.add("fadeIn");

typeWriter(storyTitle,
"Happy Anniversary... ❤️",
80,

()=>{

typeWriter(storyText,

"Baby Girl... 🥹\n\nI love you more than words can ever explain...\n\nDo you love me? 🥺❤️",

40,

()=>{

choiceButtons.style.display="block";

});

});

}
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const processing = document.getElementById("processing");
const processingText = document.getElementById("processingText");

function runAway(e){

e.preventDefault();  

noBtn.style.position="fixed";  

noBtn.style.left = Math.random()*80 + "%";  
noBtn.style.top = Math.random()*80 + "%";

}

noBtn.addEventListener("mouseenter", runAway);

noBtn.addEventListener("touchstart", runAway);

noBtn.addEventListener("click", function(e){
e.preventDefault();
runAway(e);
});

function startProcessing(){

choiceButtons.style.display="none";  

processing.style.display="flex";  

let messages=[  
    "Checking your heart... ❤️",  
    "Searching for love... 🥺",  
    "Almost done...",  
    "Hmm... interesting 🤨"  
];  

let index=0;  

let interval=setInterval(()=>{  

    processingText.innerHTML=messages[index];  

    index++;  

    if(index>=messages.length){  

        clearInterval(interval);  

        setTimeout(()=>{  

            processing.style.display="none";  

            startDateInvite();  

        },1000);  

    }  

},1000);

}

yesBtn.onclick=startProcessing;
const drama = document.getElementById("drama");
const dramaTitle = document.getElementById("dramaTitle");
const dramaText = document.getElementById("dramaText");
const dramaButtons = document.getElementById("dramaButtons");
const dramaYes = document.getElementById("dramaYes");
const dramaNo = document.getElementById("dramaNo");

let dramaCount = 0;

function startDrama(){

story.style.display="none";
processing.style.display="none";

drama.style.display="flex";
drama.classList.remove("fadeOut");
drama.classList.add("fadeIn");

dramaButtons.style.display="none";


typeWriter(
    dramaTitle,
    "Wait... 😳",
    80,
    ()=>{

        typeWriter(
            dramaText,
            "Why...? You don't love me anymore? 🥺",
            50,
            ()=>{

                dramaButtons.style.display="block";

            }
        );

    }
);

}

function continueDrama(){

    dramaCount++;


    if(dramaCount == 1){

        typeWriter(
            dramaTitle,
            "Wait... 😳",
            80,
            ()=>{

                typeWriter(
                    dramaText,
                    "No date? Really? 🥺💔",
                    50,
                    ()=>{
                        dramaButtons.style.display="block";
                    }
                );

            }
        );

    }


    else if(dramaCount == 2){

        typeWriter(
            dramaTitle,
            "Seriously...? 😭",
            80,
            ()=>{

                typeWriter(
                    dramaText,
                    "So you don't want to spend time with me? 🥲",
                    50,
                    ()=>{
                        dramaButtons.style.display="block";
                    }
                );

            }
        );

    }


    else if(dramaCount == 3){

        typeWriter(
            dramaTitle,
            "Okay... 😔",
            80,
            ()=>{

                typeWriter(
                    dramaText,
                    "I guess I will miss our little date then 🥺",
                    50,
                    ()=>{
                        dramaButtons.style.display="block";
                    }
                );

            }
        );

    }


    else{

    dramaTitle.innerHTML="Okay okay... 😭";

    dramaText.innerHTML="I will let you off the hook 😁❤️";

    dramaButtons.style.display="none";


    setTimeout(()=>{

        drama.style.display="none";

        datePlanner.style.display="flex";

    },2000);

}

}


dramaYes.onclick = continueDrama;

dramaNo.onclick = continueDrama;


function startMemory(){

    drama.style.display="none";

    kissGame.style.display="none";

    memory.style.display="flex";
    memory.classList.remove("fadeOut");
memory.classList.add("fadeIn");

    memoryIndex = 0;

    showMemory();

}
const dateInvite = document.getElementById("dateInvite");
const dateYes = document.getElementById("dateYes");
const dateNo = document.getElementById("dateNo");


function startDateInvite(){

    story.style.display="none";

    processing.style.display="none";

    dateInvite.style.display="flex";
    dateInvite.classList.remove("fadeOut");
dateInvite.classList.add("fadeIn");

    dateInvite.classList.remove("fadeOut");

    dateInvite.classList.add("fadeIn");

}


const datePlanner = document.getElementById("datePlanner");
const confirmDate = document.getElementById("confirmDate");
const kissGame = document.getElementById("kissGame");
const memory = document.getElementById("memory");

dateYes.onclick=function(){

    dateInvite.style.display="none";

    if(datePlanner){
        datePlanner.style.display="flex";
        datePlanner.classList.remove("fadeOut");
datePlanner.classList.add("fadeIn");
    }

};


if(confirmDate){

const confirmed = document.getElementById("confirmed");
const continueKiss = document.getElementById("continueKiss");


confirmDate.onclick=function(){

    datePlanner.style.display="none";

    confirmed.style.display="flex";
    confirmed.classList.remove("fadeOut");
confirmed.classList.add("fadeIn");

};


continueKiss.onclick=function(){

    confirmed.style.display="none";

    startKissGame();

};

}


dateNo.onclick=function(){

    dateInvite.style.display="none";

    startDrama();

};
function startKissGame(){

    if(kissGame){
        kissGame.style.display="flex";
        kissGame.classList.remove("fadeOut");
kissGame.classList.add("fadeIn");
    }

}
const kissBtn = document.getElementById("kissBtn");
const slapBtn = document.getElementById("slapBtn");
const kissText = document.getElementById("kissText");

let slapCount = 0;


kissBtn.onclick=function(){

    kissText.innerHTML="🥹❤️ Aww... I knew you couldn't resist. Love youuuuu ❤️";

    setTimeout(()=>{

        kissGame.style.display="none";

        memory.style.display="flex";

    },2000);

};


slapBtn.onclick=function(){

    slapCount++;

    if(slapCount==1){

        kissText.innerHTML="😭 Heyyy! Why are you hitting me?";

    }

    else if(slapCount==2){

        kissText.innerHTML="🥺 I only asked for one kiss...";

    }

    else if(slapCount==3){

        kissText.innerHTML="💔 You don't want to give your baby a kiss?";

    }

    else if(slapCount==4){

        kissText.innerHTML="😔 Fine... I surrender.";

    }

    else{

        slapBtn.style.display="none";

        kissText.innerHTML="🥹 Pleeease... Just one kiss? ❤️";

    }

};
const memoryText=document.getElementById("memoryText");
const nextMemory=document.getElementById("nextMemory");

const memories=[

`❤️ Memory 1 – The Beginning

Hello, my little Baby Girl. 😘💖

So... here it is—my gift for you. 🎁❤️

I still remember how I truly started falling for you. 🥹 The first time I really noticed and recognized you was when we went to Rimi's birthday. 🎂✨

That was the moment I looked at you and thought,

"God... she's an angel." 😇❤️

I genuinely believed there was no way someone as cute, beautiful, and amazing as you could ever be mine. 🥺💕

But slowly... day by day... 🌸

Maybe God decided to use all of my luck 🍀 and blessed me with the most beautiful face 😍 and the kindest soul 🫶 I could ever ask for. ❤️`,

`❤️ Memory 2 – Our Little Moments

I still remember our late-night chats 🌙💬 back in high school.

Every single conversation pulled me deeper into your love. 🥹❤️

Those silly conversations 😂, tiny phone calls 📞, our games 🎮, inside jokes 🤭 and you somehow turning me into a functioning robot 🤖😂...

Every little moment made me fall for you even more. ❤️`,

`❤️ Memory 3 – You Mean Everything

Every day ☀️

Every night 🌙

Every minute ⏳

Every second ❤️

Every moment ♾️

You are amazing ✨

Beautiful ❤️

Elegant 🌹

Hot 🔥

Sexy 😘

Cool 😎

Pretty 🥹

And the CUTEST girl I've ever known. 🥰

You are my best friend, my girlfriend, my life, my world...

My everything. ❤️`,

`❤️ Memory 4 – Thank You

Thank you for choosing me. ❤️

Thank you for loving me. 🥹

Thank you for accepting me. 💕

I can never explain how grateful I am to have you.

Thank you...

For everything. ❤️`

];

let memoryIndex=0;

function showMemory(){

    memoryText.innerHTML = memories[memoryIndex].replace(/\n/g,"<br><br>");

    memoryText.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

nextMemory.onclick=function(){

    memoryIndex++;

    if(memoryIndex<memories.length){

        showMemory();

    }

    else{

        memory.style.display="none";

        startFinalSurprise();

    }

};

showMemory();
const finalSurprise=document.getElementById("finalSurprise");
const restartBtn=document.getElementById("restartBtn");

function startFinalSurprise(){

    memory.style.display="none";

    finalSurprise.style.display="flex";
    finalMode = true;
    startFinalHearts();
    finalSurprise.classList.remove("fadeOut");
finalSurprise.classList.add("fadeIn");

    const finalContent=document.getElementById("finalContent");

    const line1=document.getElementById("line1");
    const line2=document.getElementById("line2");
    const line3=document.getElementById("line3");
    const line4=document.getElementById("line4");
    const line5=document.getElementById("line5");

    finalContent.style.opacity="1";

    setTimeout(()=>{
      launchConfetti();
    line1.style.opacity="1";
    line1.style.transform="translateY(0)";
},800);

setTimeout(()=>{
    line2.style.opacity="1";
    line2.style.transform="translateY(0)";
},2200);

setTimeout(()=>{
    line3.style.opacity="1";
    line3.style.transform="translateY(0)";
},3600);

setTimeout(()=>{
    line4.style.opacity="1";
    line4.style.transform="translateY(0)";
},5000);

setTimeout(()=>{
    line5.style.opacity="1";
    line5.style.transform="translateY(0)";
},6500);

setTimeout(()=>{
    restartBtn.style.opacity="1";
    restartBtn.style.transform="translateY(0)";
},8000);

}

restartBtn.onclick=function(){

    stopFinalHearts();

    location.reload();

}
const confetti=document.getElementById("confetti");

function launchConfetti(){

    const colors=[

        "#ff4d6d",
        "#ff8fab",
        "#ffd6e0",
        "#ffffff",
        "#ffc300"

    ];

    for(let i=0;i<120;i++){

        const piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=(Math.random()*95)+"%";

        piece.style.background=colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDuration=(3+Math.random()*3)+"s";

        piece.style.animationDelay=(Math.random()*2)+"s";

        confetti.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },7000);

    }

}
const bgMusic=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=function(){

    if(!playing){

        bgMusic.play();

        musicBtn.innerHTML="⏸️ Pause";

        playing=true;

    }

    else{

        bgMusic.pause();

        musicBtn.innerHTML="🎵 Music";

        playing=false;

    }

};
let finalHeartInterval;

function startFinalHearts(){

    finalHeartInterval = setInterval(()=>{

        createHeart();

    },180);

}

function stopFinalHearts(){

    clearInterval(finalHeartInterval);

}