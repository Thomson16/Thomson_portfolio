/* ===========================
   THOMSON PORTFOLIO
   MAIN.JS (PART 1/2)
=========================== */

// ================= PRELOADER =================

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 1800);
});

// ================= SCROLL PROGRESS =================

const progressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";
});

// ================= CUSTOM CURSOR =================

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

window.addEventListener("mousemove", e => {

    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";

    setTimeout(() => {

        ring.style.left = e.clientX + "px";
        ring.style.top = e.clientY + "px";

    }, 70);

});

// ================= THEME =================

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    if (document.body.dataset.theme === "dark") {

        document.body.dataset.theme = "light";
        themeBtn.innerHTML = "☀";

    }

    else {

        document.body.dataset.theme = "dark";
        themeBtn.innerHTML = "🌙";

    }

});

// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ================= REVEAL =================

const revealElements = document.querySelectorAll(".reveal");

function reveal() {

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ================= TYPING EFFECT =================

const typing = document.querySelector(".hero-role");

const roles = [

    "MCA Student",

    "Data Scientist",

    "Python Developer",

    "Machine Learning Enthusiast",

    "Web Developer"

];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let current = roles[roleIndex];

    if (!deleting) {

        typing.textContent =
            current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    }

    else {

        typing.textContent =
            current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 40 : 90);

}

typeEffect();

// ================= COUNTER =================

const numbers = document.querySelectorAll(".num");

numbers.forEach(num => {

    let target =
        parseInt(num.innerText) || 0;

    if (target === 0) return;

    let count = 0;

    let speed = target / 80;

    function update() {

        count += speed;

        if (count < target) {

            num.innerText = Math.floor(count) + "+";

            requestAnimationFrame(update);

        }

        else {

            num.innerText = target + "+";

        }

    }

    update();

});

// ================= PROJECT DATA =================

const projectData = {

    p1: {

        title: "Portfolio Builder Platform",

        desc: "Professional platform where users create portfolios without coding.",

        tech: "Node.js, Express, SQLite, HTML, CSS, JavaScript"

    },

    p2: {

        title: "AI Job Recommendation",

        desc: "Machine Learning system recommending jobs using TF-IDF & Cosine Similarity.",

        tech: "Python, Pandas, Scikit-learn"

    },

    p3: {

        title: "Student Performance Prediction",

        desc: "Regression model predicting academic performance.",

        tech: "Machine Learning"

    },

    p4: {

        title: "Smart Career Platform",

        desc: "Career guidance SaaS for students.",

        tech: "AI + Web"

    },

    p5: {

        title: "International Preschool Website",

        desc: "Modern school management website.",

        tech: "HTML CSS JS"

    }

};



/* ======================================
   MAIN.JS PART 2/2
====================================== */

// ================= PROJECT MODAL =================

const cards = document.querySelectorAll(".proj-card");
const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".modal-close");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const id = card.dataset.project;

        const project = projectData[id];

        modalBody.innerHTML = `
            <h2>${project.title}</h2>

            <br>

            <p>${project.desc}</p>

            <br>

            <h4>Technologies Used</h4>

            <p>${project.tech}</p>

            <br>

            <button class="btn btn-primary">
                View Project
            </button>
        `;

        modal.classList.add("active");

    });

});

closeBtn.addEventListener("click", () => {

    modal.classList.remove("active");

});

window.addEventListener("click", e => {

    if (e.target === modal) {

        modal.classList.remove("active");

    }

});

// ================= CONTACT FORM =================

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector("textarea").value.trim();

  status.style.color = "#00e5ff";
  status.innerHTML = "Sending message...";

  try {
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Message failed");
    }

    status.style.color = "#22c55e";
    status.innerHTML = "✅ Message sent successfully!";
    form.reset();

  } catch (error) {
    status.style.color = "#ef4444";
    status.innerHTML = "❌ Message not sent. Start backend server and try again.";
    console.error(error);
  }
});
// ================= BACK TO TOP =================

const topBtn = document.getElementById("back-to-top");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ================= NAVBAR SHADOW =================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        navbar.style.background="rgba(5,8,22,.95)";
        navbar.style.boxShadow="0 20px 50px rgba(0,0,0,.45)";

    }

    else{

        navbar.style.background="rgba(5,8,22,.70)";
        navbar.style.boxShadow="none";

    }

});

// ================= SMOOTH LINKS =================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

        navLinks.classList.remove("active");

    });

});

// ================= FLOAT CARDS =================

const floatCards=document.querySelectorAll(".skill-card,.proj-card,.cert-card");

floatCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/18;

        const rotateX=(rect.height/2-y)/18;

        card.style.transform=
        `perspective(900px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=
        "perspective(900px) rotateX(0) rotateY(0)";

    });

});

// ================= RANDOM GLOW =================

const hero=document.querySelector(".hero");

hero.addEventListener("mousemove",(e)=>{

    hero.style.background=
    `radial-gradient(circle at ${e.clientX}px ${e.clientY}px,
    rgba(0,229,255,.15),
    transparent 35%)`;

});

// ================= PARALLAX =================

window.addEventListener("scroll",()=>{

    const offset=window.pageYOffset;

    const canvas=document.getElementById("hero-canvas");

    if(canvas){

        canvas.style.transform=
        `translateY(${offset*0.3}px)`;

    }

});

// ================= ACTIVE NAV =================

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(sec=>{

        const top=sec.offsetTop-150;

        const height=sec.clientHeight;

        if(pageYOffset>=top){

            current=sec.getAttribute("id");

        }

    });

    document.querySelectorAll(".nav-links a").forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// ================= BUTTON RIPPLE =================

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        let circle=document.createElement("span");

        let d=Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=d+"px";
        circle.style.height=d+"px";

        circle.style.left=
        e.clientX-this.offsetLeft-d/2+"px";

        circle.style.top=
        e.clientY-this.offsetTop-d/2+"px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(()=>{

            circle.remove();

        },600);

    });

});

// ================= CONSOLE =================

console.log("%cWelcome To Thomson Portfolio",
"color:#00e5ff;font-size:22px;font-weight:bold;");

console.log("%cDesigned with ❤️ by Thomson",
"color:#7c3aed;font-size:15px;");

console.log("Portfolio Loaded Successfully");


const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", () => {

    const input = document.getElementById("userInput");

    const chat = document.getElementById("chatBox");

    const question = input.value.trim();

    if(question==="") return;

    chat.innerHTML +=
    `<div class="user-msg">${question}</div>`;

    let answer="";

    switch(question.toLowerCase()){

        case "skills":

            answer="Thomson is skilled in Python, Machine Learning, Data Science, HTML, CSS, JavaScript, SQL and Node.js.";

            break;

        case "projects":

            answer="Thomson has built Portfolio Builder Platform, AI Job Recommendation System, Student Performance Prediction and Smart Career Platform.";

            break;

        case "resume":

            answer="You can download Thomson's resume from the Resume section.";

            break;

        case "education":

            answer="Currently pursuing MCA after completing B.Sc Computer Science.";

            break;

        default:

            answer="I'm still learning 😊 Please ask about Skills, Projects, Resume or Education.";

    }

    setTimeout(()=>{

        chat.innerHTML +=
        `<div class="bot-msg">${answer}</div>`;

        chat.scrollTop = chat.scrollHeight;

    },700);

    input.value="";

});