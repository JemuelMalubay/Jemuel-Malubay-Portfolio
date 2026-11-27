const yearElement = document.getElementById("year");
const helloButton = document.getElementById("helloBtn");
const helloMessage = document.getElementById("helloMessage");

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Automatic copyright year
yearElement.textContent = new Date().getFullYear();

// Load saved theme, or use dark mode by default
const savedTheme = localStorage.getItem("achievementHubTheme");
const initialTheme = savedTheme || "dark";

function applyTheme(theme) {
    root.dataset.theme = theme;

    if (theme === "light") {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );
    } else {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );
    }
}

// Apply the initial theme
applyTheme(initialTheme);

// Toggle between light and dark
themeToggle.addEventListener("click", function () {
    const currentTheme = root.dataset.theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("achievementHubTheme", newTheme);
});

// Preloader / Splash Screen fade-out
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.classList.add("fade-out");
        setTimeout(() => {
            preloader.style.display = "none";
        }, 1200);
    }
});

// Say Hello button
if (helloButton && helloMessage) {
    helloButton.addEventListener("click", function () {
        helloMessage.textContent =
            "Hello! Thanks for visiting my Achievement Hub! 💜";
    });
}

// Contact form submission handler
const contactForm = document.getElementById("contactForm");
const contactFormMessage = document.getElementById("contactFormMessage");

if (contactForm && contactFormMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(contactForm);

        contactFormMessage.textContent = "Sending your message...";
        contactFormMessage.classList.add("show");
        contactFormMessage.style.color = "";

        fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
        })
            .then((response) => {
                if (response.ok) {
                    contactFormMessage.textContent =
                        "Thank you for your message! I'll get back to you soon.";
                    contactFormMessage.style.color = "#22c55e";
                    contactForm.reset();
                } else {
                    contactFormMessage.textContent =
                        "Oops! Something went wrong. Please try again.";
                    contactFormMessage.style.color = "#ef4444";
                }
            })
            .catch(() => {
                contactFormMessage.textContent =
                    "Oops! Something went wrong. Please try again.";
                contactFormMessage.style.color = "#ef4444";
            })
            .finally(() => {
                setTimeout(() => {
                    contactFormMessage.classList.remove("show");
                }, 5000);
            });
    });
}







document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar nav a[href^='#']");
    const sections = Array.from(navLinks)
        .map((link) => {
            const id = link.getAttribute("href").slice(1);
            return document.getElementById(id);
        })
        .filter(Boolean);

    function setActiveLink(sectionId) {
        navLinks.forEach((link) => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${sectionId}`
            );
        });
    }

    function updateHeaderState() {
        navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    function updateActiveLink() {
        const marker = 150;
        let currentSection = "";

        // Piliin ang huling section na umabot na sa marker.
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= marker) {
                currentSection = section.id;
            }
        });

        // Sa pinakailalim ng page, Contacts ang active.
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (atBottom) {
            currentSection = "contact";
        }

        setActiveLink(currentSection);
    }

    // I-highlight agad ang section na pinindot.
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            if (!target) {
                return;
            }

            event.preventDefault();
            setActiveLink(target.id);
            window.history.pushState(null, "", link.hash);

            const top = Math.max(
                0,
                target.getBoundingClientRect().top +
                    window.scrollY -
                    navbar.getBoundingClientRect().height
            );

            window.scrollTo({ top, behavior: "smooth" });
        });
    });

    // JLM logo — scroll to top/home section
    const logoLink = document.querySelector(".navbar .logo");
    if (logoLink) {
        logoLink.addEventListener("click", (event) => {
            event.preventDefault();
            const target = document.getElementById("home");
            if (!target) return;

            setActiveLink("home");
            window.history.pushState(null, "", "#home");

            const top = Math.max(
                0,
                target.getBoundingClientRect().top +
                    window.scrollY -
                    navbar.getBoundingClientRect().height
            );

            window.scrollTo({ top, behavior: "smooth" });
        });
    }

    // Hero "Get in Touch" button — scroll to Contact section same as nav link
    const heroContactBtn = document.querySelector(".hero-button[href='#contact']");
    if (heroContactBtn) {
        heroContactBtn.addEventListener("click", (event) => {
            const target = document.getElementById("contact");
            if (!target) return;

            event.preventDefault();
            setActiveLink("contact");
            window.history.pushState(null, "", "#contact");

            const top = Math.max(
                0,
                target.getBoundingClientRect().top +
                    window.scrollY -
                    navbar.getBoundingClientRect().height
            );

            window.scrollTo({ top, behavior: "smooth" });
        });
    }

    // I-update rin ang highlight kapag mano-manong nag-scroll.
    window.addEventListener("scroll", () => {
        updateHeaderState();
        updateActiveLink();
    }, { passive: true });

    window.addEventListener("load", () => {
        updateHeaderState();
        updateActiveLink();
    });
    window.addEventListener("hashchange", updateActiveLink);

    updateHeaderState();
    updateActiveLink();
});

// Project Detail Modal
const projectCards = document.querySelectorAll(".project-card");
const modal = document.getElementById("projectModal");
const modalBackdrop = document.querySelector(".modal-backdrop");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalBadge = document.getElementById("modalBadge");
const modalDescription = document.getElementById("modalDescription");
const modalFeatures = document.getElementById("modalFeatures");
const modalTechnologies = document.getElementById("modalTechnologies");

function openModal(card) {
    const title = card.dataset.title;
    const bannerGradient = card.dataset.bannerGradient;
    const imageSrc = card.dataset.image;
    const badge = card.dataset.badge;
    const description = card.dataset.description;
    const keyFeatures = JSON.parse(card.dataset.keyFeatures || "[]");
    const technologies = JSON.parse(card.dataset.technologies || "[]");

    modalTitle.textContent = title;
    modalImage.src = imageSrc;
    modalImage.alt = title + " preview";
    modalBadge.textContent = badge;
    modalDescription.textContent = description;

    const modalBanner = modal.querySelector(".modal-banner");
    if (bannerGradient) {
        modalBanner.style.background = bannerGradient;
    }

    modalFeatures.innerHTML = keyFeatures
        .map((feature) => `<li>${feature}</li>`)
        .join("");

    modalTechnologies.innerHTML = technologies
        .map((tech) => `<span>${tech}</span>`)
        .join("");

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
}

projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card));
});

modalClose.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modal.style.display === "flex") {
            closeModal();
        }
        if (mobileMenuBtn && mobileMenuBtn.classList.contains("active")) {
            mobileMenuBtn.classList.remove("active");
            mainNav.classList.remove("nav-open");
            body.classList.remove("nav-open");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
    }
});

// Mobile navigation menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");
const body = document.body;

if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mobileMenuBtn.classList.contains("active");
        mobileMenuBtn.classList.toggle("active");
        mainNav.classList.toggle("nav-open");
        body.classList.toggle("nav-open");
        mobileMenuBtn.setAttribute("aria-expanded", !isOpen);
    });

    // Close menu when clicking a nav link
    const navLinks = mainNav.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenuBtn.classList.remove("active");
            mainNav.classList.remove("nav-open");
            body.classList.remove("nav-open");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
    });

    // Close menu on window resize above mobile breakpoint
    window.addEventListener("resize", () => {
        if (window.innerWidth > 800) {
            mobileMenuBtn.classList.remove("active");
            mainNav.classList.remove("nav-open");
            body.classList.remove("nav-open");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
    });
}
