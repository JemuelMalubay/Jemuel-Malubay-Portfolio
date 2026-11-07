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

// Say Hello button
if (helloButton && helloMessage) {
    helloButton.addEventListener("click", function () {
        helloMessage.textContent =
            "Hello! Thanks for visiting my Achievement Hub! 💜";
    });
}







document.addEventListener("DOMContentLoaded", () => {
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
        link.addEventListener("click", () => {
            setActiveLink(link.getAttribute("href").slice(1));
        });
    });

    // I-update rin ang highlight kapag mano-manong nag-scroll.
    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    window.addEventListener("load", updateActiveLink);
    window.addEventListener("hashchange", updateActiveLink);

    updateActiveLink();
});

