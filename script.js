// ===============================
// TYPING ANIMATION
// ===============================

const roles = [
    "Full Stack Developer",
    "Data Analyst",
    "Apache Spark Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    if(!typing) return;

    let current = roles[roleIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }else{

        typing.textContent = current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            roleIndex++;

            if(roleIndex>=roles.length){

                roleIndex=0;

            }

        }

    }

    setTimeout(typeEffect,deleting?50:100);

}

typeEffect();


// ===============================
// SCROLL PROGRESS BAR
// ===============================

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const percent=(scrollTop/height)*100;

const progress=document.getElementById("progressBar");

if(progress){

progress.style.width=percent+"%";

}

});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}


// ===============================
// COUNTER ANIMATION
// ===============================

const counters=document.querySelectorAll(".counter");

const speed=200;

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.target;

const update=()=>{

const current=+counter.innerText;

const increment=Math.ceil(target/speed);

if(current<target){

counter.innerText=current+increment;

setTimeout(update,10);

}else{

counter.innerText=target;

}

};

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>counterObserver.observe(counter));
// ===============================
// SKILL BAR ANIMATION
// ===============================

const skillBars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const bar = entry.target;
            const width = bar.style.width || getComputedStyle(bar).width;

            if (bar.classList.contains("html")) bar.style.width = "95%";
            if (bar.classList.contains("css")) bar.style.width = "90%";
            if (bar.classList.contains("bootstrap")) bar.style.width = "90%";
            if (bar.classList.contains("js")) bar.style.width = "85%";
            if (bar.classList.contains("python")) bar.style.width = "85%";
            if (bar.classList.contains("powerbi")) bar.style.width = "90%";
            if (bar.classList.contains("excel")) bar.style.width = "88%";
            if (bar.classList.contains("spark")) bar.style.width = "75%";

            skillObserver.unobserve(bar);

        }

    });

},{threshold:0.5});

skillBars.forEach(bar=>{

    bar.style.width="0%";

    skillObserver.observe(bar);

});


// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll(
"section,.project-card,.hire-card,.achievement-card,.service-card,.education-card,.certificate-card,.tech-card,.expert-card,.pro-card,.language-card"
);

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";
entry.target.style.transition="all .8s ease";

}

});

},{threshold:0.15});

reveals.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(70px)";

revealObserver.observe(item);

});


// ===============================
// ACTIVE NAV LINK
// ===============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

const height=section.offsetHeight;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ===============================
// MOBILE MENU
// ===============================

const menuBtn=document.querySelector(".menu-btn");

const nav=document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

nav.classList.toggle("show");

});

}

document.querySelectorAll(".nav-links a").forEach(link=>{

link.onclick=()=>{

nav.classList.remove("show");

}

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});
// ======================================
// PROJECT FILTER
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.innerText.trim().toLowerCase();

        projectCards.forEach(card => {

            const projectCategory = card.querySelector(".project-category")
                .innerText
                .trim()
                .toLowerCase();

            if (category === "all") {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";

                }, 100);

            } else if (projectCategory.includes(category)) {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";

                }, 100);

            } else {

                card.style.opacity = "0";
                card.style.transform = "scale(.9)";

                setTimeout(() => {

                    card.style.display = "none";

                }, 300);

            }

        });

    });

});


// ======================================
// FLOATING PARTICLES
// ======================================

const particles = document.querySelector(".particles");

if (particles) {

    for (let i = 0; i < 40; i++) {

        const particle = document.createElement("span");

        particle.style.position = "absolute";
        particle.style.width = Math.random() * 6 + 2 + "px";
        particle.style.height = particle.style.width;
        particle.style.borderRadius = "50%";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.background =
            Math.random() > 0.5 ? "#ff7b00" : "#8b5cf6";

        particle.style.opacity = Math.random();

        particle.style.animation = `floatParticle ${4 + Math.random() * 8}s linear infinite`;

        particle.style.animationDelay = Math.random() * 5 + "s";

        particles.appendChild(particle);

    }

}


// ======================================
// MOUSE GLOW EFFECT
// ======================================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle, rgba(255,123,0,.18), rgba(139,92,246,.10), transparent)";
glow.style.filter = "blur(40px)";
glow.style.zIndex = "-1";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX - 125 + "px";
    glow.style.top = e.clientY - 125 + "px";

});


// ======================================
// NAVBAR SHADOW
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5,8,22,.95)";
        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(5,8,22,.45)";
        header.style.boxShadow = "none";

    }

});


// ======================================
// FLOATING ANIMATION
// ======================================

const floatingCards = document.querySelectorAll(
".project-card,.service-card,.hire-card,.achievement-card"
);

floatingCards.forEach((card, index) => {

    card.animate(

        [
            {
                transform: "translateY(0px)"
            },
            {
                transform: "translateY(-8px)"
            },
            {
                transform: "translateY(0px)"
            }

        ],

        {
            duration: 3500 + index * 250,
            iterations: Infinity
        }

    );

});


// ======================================
// PRELOADER (OPTIONAL)
// ======================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


// ======================================
// CONSOLE MESSAGE
// ======================================

console.log(
"%cPortfolio Developed by Deepak Kumar",
"color:#ff7b00;font-size:20px;font-weight:bold;"
);