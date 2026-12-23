// ===========================
// TYPING ANIMATION
// ===========================
if (typeof Typed !== "undefined" && document.getElementById("typing")) {
    new Typed("#typing", {
        strings: [
            "STEPA",
            "STM NEPER",
            "PENDAKI",
            "CONTENT CREATOR",
            "TIM SAR",
            "GAMER",
            "PECINTA ALAM"
        ],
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
            line_linked: {
                enable: true,
                distance: 150,
                color: "#38bdf8",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 160, line_linked: { opacity: 1 } },
                push: { particles_nb: 4 }
            }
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
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        localStorage.setItem("theme", isLight ? "light" : "dark");
        themeBtn.textContent = isLight ? "🌙" : "☀️";
    });
}

// ===========================
// NAVBAR SCROLL
// ===========================
const header = document.querySelector("header");
if (header) {
    const updateHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
    };
    window.addEventListener("scroll", updateHeader);
    updateHeader();
}

// ===========================
// FADE IN ON SCROLL
// ===========================
const hiddenElements = document.querySelectorAll(".hidden");
if ("IntersectionObserver" in window && hiddenElements.length > 0) {
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    hiddenElements.forEach((el) => observer.observe(el));
} else {
    hiddenElements.forEach((el) => el.classList.add("show"));
}

// ===========================
// PHOTO CARD 3D HOVER
// ===========================
const photo = document.querySelector(".photo-card");
if (photo) {
    photo.addEventListener("mousemove", (e) => {
        const rect = photo.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        photo.style.transform = `rotateY(${(x - centerX) / 20}deg) rotateX(${-(y - centerY) / 20}deg)`;
    });

    photo.addEventListener("mouseleave", () => {
        photo.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}

// ===========================
// DIGITAL CLOCK
// ===========================
function updateClock() {
    const clockEl = document.getElementById("clock");
    if (!clockEl) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    clockEl.textContent = `${hours}:${minutes}:${seconds}`;
}

if (document.getElementById("clock")) {
    updateClock();
    setInterval(updateClock, 1000);
}

// ===========================
// BACK TO TOP
// ===========================
const topBtn = document.getElementById("topBtn");
if (topBtn) {
    const toggleTopBtn = () => {
        topBtn.style.display = window.scrollY > 300 ? "flex" : "none";
    };
    window.addEventListener("scroll", toggleTopBtn);
    toggleTopBtn();

    topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===========================
// LOADING SCREEN
// ===========================
function hideLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
    setTimeout(() => {
        loader.style.display = "none";
    }, 600);
}

if (document.readyState === "complete") {
    hideLoader();
} else {
    window.addEventListener("load", hideLoader);
}

// ===========================
// PAGE TRANSITION ANIMATION
// ===========================
(function initPageTransitions() {
    const TRANSITION_MS = 320;

    // Pastikan tidak stuck invisible saat tombol Back/Forward browser ditekan
    window.addEventListener("pageshow", () => {
        document.body.classList.remove("page-leaving");
    });

    document.addEventListener("click", (e) => {
        const link = e.target.closest("a");
        if (!link) return;

        // Abaikan klik dengan tombol modifier (buka tab baru, dll.)
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
            return;
        }

        const rawHref = link.getAttribute("href");
        if (!rawHref) return;

        // Abaikan target _blank, download, anchor #, mailto, tel, atau link eksternal
        if (
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            rawHref.startsWith("#") ||
            rawHref.startsWith("mailto:") ||
            rawHref.startsWith("tel:") ||
            rawHref.startsWith("javascript:")
        ) {
            return;
        }

        let targetUrl;
        try {
            targetUrl = new URL(link.href, window.location.href);
        } catch {
            return;
        }

        // Hanya animasikan navigasi ke halaman lokal/domain yang sama
        if (targetUrl.origin !== window.location.origin) return;
        if (
            targetUrl.pathname === window.location.pathname &&
            targetUrl.search === window.location.search
        ) {
            return;
        }

        e.preventDefault();
        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = targetUrl.href;
        }, TRANSITION_MS);
    });
})();
