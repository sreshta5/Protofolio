/* ===============================
   AOS ANIMATION
================================= */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* ===============================
   TYPING EFFECT
================================= */

new Typed("#typing", {

    strings: [
        "Software Engineer",
        "AI Enthusiast",
        "Full Stack Developer",
        "Problem Solver",
        "Salesforce Developer"
    ],

    typeSpeed: 70,
    backSpeed: 45,
    backDelay: 1800,
    loop: true

});

/* ===============================
   DARK MODE
================================= */

const themeBtn = document.querySelector(".theme-btn");

let dark = false;

themeBtn.addEventListener("click", () => {

    dark = !dark;

    if (dark) {

        document.body.style.background = "#0f172a";
        document.body.style.color = "white";

        document.querySelector("header").style.background =
            "rgba(15,23,42,.85)";

        document.querySelectorAll(".card,.stat-card,.project-card,.achievement-card,.contact-box,.skill")
            .forEach(el => {

                el.style.background = "#1e293b";
                el.style.color = "white";

            });

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

    else {

        location.reload();

    }

});

/* ===============================
   ACTIVE NAVBAR
================================= */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ===============================
   HERO PARALLAX
================================= */

window.addEventListener("mousemove", (e) => {

    const profile = document.querySelector(".profile-card");

    const x = (window.innerWidth / 2 - e.pageX) / 35;

    const y = (window.innerHeight / 2 - e.pageY) / 35;

    profile.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

/* ===============================
   SKILL HOVER GLOW
================================= */

document.querySelectorAll(".skill").forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.boxShadow =
            "0 15px 40px rgba(79,124,255,.45)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.boxShadow =
            "0 15px 30px rgba(0,0,0,.12)";

    });

});

/* ===============================
   PROJECT CARD EFFECT
================================= */

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(79,124,255,.12),
            white 65%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "white";

    });

});

/* ===============================
   FLOATING BLOBS
================================= */

document.querySelectorAll(".blob").forEach(blob => {

    let random = Math.random() * 25 + 15;

    blob.style.animationDuration = random + "s";

});

/* ===============================
   SCROLL TO TOP
================================= */

const topBtn = document.createElement("button");

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topBtn.className = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:25px;
bottom:25px;
height:55px;
width:55px;
border:none;
border-radius:50%;
background:linear-gradient(135deg,#4f7cff,#915cff);
color:white;
font-size:20px;
cursor:pointer;
display:none;
box-shadow:0 12px 30px rgba(79,124,255,.35);
z-index:999;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===============================
   NAVBAR SHADOW
================================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.1)";

    }

    else {

        header.style.boxShadow = "none";

    }

});

/* ===============================
   LOADER
================================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity .7s ease";

        document.body.style.opacity = "1";

    }, 100);

});
