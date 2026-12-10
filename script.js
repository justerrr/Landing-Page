const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".carousel-dot");
const previousButton = document.getElementById("previousImage");
const nextButton = document.getElementById("nextImage");
let currentSlide = 0;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === currentSlide;
        slide.classList.toggle("active", isActive);
        dots[slideIndex].classList.toggle("active", isActive);
        dots[slideIndex].setAttribute("aria-pressed", String(isActive));
    });
}

nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.textContent = "☰";
    });
});

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    alert(`Thanks, ${name}! Your message is ready. Connect this form to an email service to receive submissions.`);
    contactForm.reset();
});
