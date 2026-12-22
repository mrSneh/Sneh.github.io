
// =====================================
// 1. TYPING ANIMATION
// =====================================

const typingElement = document.getElementById("typing");

const roles = [
    "Software Developer",
    "AI Enthusiast",
    "Python Programmer",
    "Tech Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

if (typingElement) {
    typeEffect();
}


// =====================================
// 2. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


// =====================================
// 3. ACTIVE NAVBAR LINK
// =====================================

const navLinks = document.querySelectorAll(
    ".navbar ul a"
);

const sections = document.querySelectorAll(
    "section[id]"
);

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active-link");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveLink
);

updateActiveLink();


// =====================================
// 4. BACK TO TOP BUTTON
// =====================================

const topButton =
    document.getElementById("topButton");

if (topButton) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// =====================================
// 5. AUTOMATIC FOOTER YEAR
// =====================================

const yearElement =
    document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


// =====================================
// 6. CONSOLE MESSAGE
// =====================================

console.log(
    "Welcome to Sneh Mehta's Portfolio!"
);

console.log(
    "Portfolio loaded successfully."
);

