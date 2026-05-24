const roles = [
    "Data Analyst",
    "Power BI Enthusiast",
    "Python Developer",
    "SQL Learner"
];

let index = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {

    currentRole = roles[index];

    if (!isDeleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex++);

        if (charIndex > currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            index++;

            if (index >= roles.length) {
                index = 0;
            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 120);
}

typeEffect();

/* Scroll Reveal */

ScrollReveal({

    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: false

});

ScrollReveal().reveal('.hero-content', {
    origin: 'top'
});

ScrollReveal().reveal('.section-title', {
    origin: 'left'
});

ScrollReveal().reveal('.about-content', {
    origin: 'bottom'
});

ScrollReveal().reveal('.skill-card', {
    origin: 'bottom',
    interval: 100
});

ScrollReveal().reveal('.project-card', {
    origin: 'bottom',
    interval: 150
});

ScrollReveal().reveal('.timeline-item', {
    origin: 'right',
    interval: 150
});

ScrollReveal().reveal('.contact-content', {
    origin: 'bottom'
});