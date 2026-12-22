/* =====================================
   PORTFOLIO JAVASCRIPT
===================================== */


/* =====================================
   DARK / LIGHT THEME
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

function applyTheme(theme) {

    root.setAttribute("data-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

    }

}


// Initial theme

applyTheme(savedTheme === "dark" ? "dark" : "light");


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        root.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

});


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navigationItems =
    document.querySelectorAll(".nav-links a");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after clicking a link

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Close menu when pressing Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (prefersReducedMotion) {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* =====================================
   NAVIGATION ACTIVE SECTION
===================================== */

const sections =
    document.querySelectorAll("main section[id]");


const navItems =
    document.querySelectorAll(".nav-links a");


const sectionObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach(link => {

                    const isActive =
                        link.getAttribute("href") ===
                        `#${currentId}`;

                    if (isActive) {

                        link.setAttribute(
                            "aria-current",
                            "location"
                        );

                    } else {

                        link.removeAttribute(
                            "aria-current"
                        );

                    }

                });

            }

        });

    },

    {

        threshold: 0.3

    }

);


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =====================================
   CURRENT YEAR
===================================== */

const copyright =
    document.querySelector(".copyright");


if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()}`;

}


/* =====================================
   SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId =
            link.getAttribute("href");

        const target =
            document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        }

    });

});


/* =====================================
   END
===================================== */

console.log(
    "Jyothsna's portfolio website loaded successfully!"
);