// LANGUAGE SWITCH
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "id";

function changeLanguage() {
  currentLanguage = currentLanguage === "id" ? "en" : "id";

  document.querySelectorAll("[data-id][data-en]").forEach(element => {
    element.textContent = element.getAttribute("data-" + currentLanguage);
  });

  languageToggle.textContent = currentLanguage === "id" ? "EN" : "ID";
  document.documentElement.lang = currentLanguage;
}

languageToggle.addEventListener("click", changeLanguage);


// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  themeToggle.textContent = isDark ? "☀" : "☾";
});
// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("formStatus").textContent =
            "Formulir berhasil diisi! Fitur pengiriman email perlu dihubungkan.";

        contactForm.reset();
    });
}
// SCROLL ANIMATION
const revealElements = document.querySelectorAll(
    "section, .project-card, .journey-card, .certificate-card, .contact-info, .contact-form-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});