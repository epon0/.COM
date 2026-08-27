// ===========================
// TYPING ANIMATION
// ===========================
if (typeof Typed !== "undefined" && document.getElementById("typing")) {
    new Typed("#typing", {
        strings: ["STEPA", "STM NEPER", "PENDAKI", "CONTENT CREATOR", "TIM SAR", "GAMER", "PECINTA ALAM"],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });
}

// ===========================
// PARTICLES
// ===========================
if (typeof particlesJS !== "undefined" && document.getElementById("particles-js")) {
    particlesJS("particles-js", {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#38bdf8" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: false },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: "#38bdf8", opacity: 0.3, width: 1 },
            move: { enable: true, speed: 2, direction: "none", random: false, straight: false, out_mode: "out" }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: { grab: { distance: 160, line_linked: { opacity: 1 } }, push: { particles_nb: 4 } }
        },
        retina_detect: true
    });
}

// ===========================
// DARK / LIGHT MODE
// ===========================
const themeBtn = document.getElementById("darkMode");
if (themeBtn) {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeBtn.innerHTML = "🌙";
    } else {
        themeBtn.innerHTML = "☀️";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const light = document.body.classList.contains("light-mode");
        localStorage.setItem("theme", light ? "light" : "dark");
        themeBtn.innerHTML = light ? "🌙" : "☀️";
    });
}

// ===========================
// NAVBAR SCROLL
// ===========================
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (!header) return;
    if (window.scrollY > 50) {
        header.style.background = "rgba(0,0,0,.65)";
        header.style.boxShadow = "0 0 20px rgba(56,189,248,.2)";
    } else {
        header.style.background = "rgba(0,0,0,.20)";
        header.style.boxShadow = "none";
    }
});

// ===========================
// FADE IN
// ===========================
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("show");
        });
    });
    document.querySelectorAll(".hidden").forEach(el => observer.observe(el));
}

// ===========================
// PHOTO HOVER
// ===========================
const photo = document.querySelector(".photo-card");
if (photo) {
    photo.addEventListener("mousemove", e => {
        const x = e.offsetX;
        const y = e.offsetY;
        photo.style.transform = `rotateY(${(x - 150) / 20}deg) rotateX(${-(y - 150) / 20}deg)`;
    });
    photo.addEventListener("mouseleave", () => {
        photo.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}

// ===========================
// DIGITAL CLOCK
// ===========================
function clock() {
    const jam = document.getElementById("clock");
    if (!jam) return;
    const now = new Date();
    jam.innerHTML = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
}
setInterval(clock, 1000);
clock();

// ===========================
// BACK TO TOP
// ===========================
const topBtn = document.getElementById("topBtn");
if (topBtn) {
    window.addEventListener("scroll", () => {
        topBtn.style.display = document.documentElement.scrollTop > 300 ? "flex" : "none";
    });
    topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===========================
// LOADING SCREEN
// ===========================
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 600);
});
