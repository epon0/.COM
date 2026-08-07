// ===========================
// TYPING ANIMATION
// ===========================

new Typed("#typing", {

    strings: [

        "STEPA",

        "STM NEPER",

        "PENDAKI",

        "CONTENT CREATOR",

        "TIM SAR",

        "GAMER",

        "PECINTA ALAM",

    ],

    typeSpeed:70,

    backSpeed:40,

    backDelay:1500,

    loop:true

});



// ===========================
// PARTICLES
// ===========================

particlesJS("particles-js",{

"particles":{

"number":{

"value":80,

"density":{

"enable":true,

"value_area":800

}

},

"color":{

"value":"#38bdf8"

},

"shape":{

"type":"circle"

},

"opacity":{

"value":0.5,

"random":false

},

"size":{

"value":3,

"random":true

},

"line_linked":{

"enable":true,

"distance":150,

"color":"#38bdf8",

"opacity":0.3,

"width":1

},

"move":{

"enable":true,

"speed":2,

"direction":"none",

"random":false,

"straight":false,

"out_mode":"out"

}

},

"interactivity":{

"detect_on":"canvas",

"events":{

"onhover":{

"enable":true,

"mode":"grab"

},

"onclick":{

"enable":true,

"mode":"push"

},

"resize":true

},

"modes":{

"grab":{

"distance":160,

"line_linked":{

"opacity":1

}

},

"push":{

"particles_nb":4

}

}

},

"retina_detect":true

});



// ===========================
// DARK MODE
// ===========================

// ===============================
// DARK MODE
// ===============================

const darkButton = document.getElementById("darkMode");

// Cek tema yang tersimpan
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    darkButton.innerHTML = "🌙 Dark Mode";
} else {
    darkButton.innerHTML = "☀️ Light Mode";
}

darkButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");
        darkButton.innerHTML = "🌙 Dark Mode";

    } else {

        localStorage.setItem("theme", "dark");
        darkButton.innerHTML = "☀️ Light Mode";

    }

});



// ===========================
// SCROLL EFFECT NAVBAR
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.background="rgba(0,0,0,.65)";

header.style.boxShadow="0 0 20px rgba(56,189,248,.2)";

}else{

header.style.background="rgba(0,0,0,.20)";

header.style.boxShadow="none";

}

});



// ===========================
// FADE IN
// ===========================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".hidden").forEach(el=>{

observer.observe(el);

});



// ===========================
// PHOTO HOVER
// ===========================

const photo=document.querySelector(".photo-card");

photo.addEventListener("mousemove",e=>{

const x=e.offsetX;

const y=e.offsetY;

photo.style.transform=

`rotateY(${(x-150)/20}deg)
 rotateX(${-(y-150)/20}deg)`;

});

photo.addEventListener("mouseleave",()=>{

photo.style.transform="rotateY(0deg) rotateX(0deg)";

});



// ===========================
// DIGITAL CLOCK
// ===========================

function clock(){

const now=new Date();

let h=String(now.getHours()).padStart(2,"0");

let m=String(now.getMinutes()).padStart(2,"0");

let s=String(now.getSeconds()).padStart(2,"0");

const jam=document.getElementById("clock");

if(jam){

jam.innerHTML=`${h}:${m}:${s}`;

}

}

setInterval(clock,1000);

clock();



// ===========================
// BACK TO TOP
// ===========================

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(topBtn){

if(document.documentElement.scrollTop>300){

topBtn.style.display="flex";

}else{

topBtn.style.display="none";

}

}

};

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}



// ===========================
// LOADING SCREEN
// ===========================

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},600);

}

});



// ===========================
// WELCOME POPUP
// ===========================

setTimeout(()=>{

console.log("Selamat datang di Portfolio Julyan Caesar 🚀");

},1000);

const themeBtn = document.getElementById("darkMode");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){

    document.body.classList.add("light-mode");
    themeBtn.innerHTML = "🌙";

}else{

    themeBtn.innerHTML = "☀️";

}


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML = "🌙";

    }else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML = "☀️";

    }

});
