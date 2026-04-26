const navbar = document.getElementById("navbar");
const revealElements = document.querySelectorAll(".reveal");

const updateNavbar = () => {
    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.18
});

revealElements.forEach((element) => observer.observe(element));

window.addEventListener("scroll", updateNavbar);
updateNavbar();
