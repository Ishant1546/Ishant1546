
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

/* MOBILE NAVIGATION */

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});


/* PROJECT LINKS
   Replace empty strings with your actual public project URLs.
   Example: moviehub: "https://example.com"
*/

const projectLinks = {
  moviehub: "",
  lizardmods: "",
  "minecraft-discord": ""
};

document.querySelectorAll(".project-title-link").forEach(link => {
  const projectUrl = projectLinks[link.dataset.project]?.trim();

  if (projectUrl) {
    link.href = projectUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = "Open project";
    link.classList.remove("is-unavailable");
  } else {
    link.href = "#";
    link.classList.add("is-unavailable");
    link.title = "Project link not configured";

    link.addEventListener("click", event => {
      event.preventDefault();
    });
  }
});


/* THEME SWITCHER
   Light -> Dark
   Saves the selected theme in localStorage.
*/

const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");

const themeOrder = ["dark", "light"];

const themeSymbols = {
  dark: "☾",
  light: "☼",
};

let currentTheme = "dark";

try {
  const savedTheme = localStorage.getItem("ishant-portfolio-theme");

  if (themeOrder.includes(savedTheme)) {
    currentTheme = savedTheme;
  }
} catch (error) {
  console.warn("Theme preference storage is unavailable.");
}

function applyTheme(theme) {
  currentTheme = theme;

  if (theme === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.dataset.theme = theme;
  }

  const label = theme.charAt(0).toUpperCase() + theme.slice(1);

  if (themeLabel) {
    themeLabel.textContent = label;
  }

  if (themeIcon) {
    themeIcon.textContent = themeSymbols[theme];
  }

  if (themeButton) {
    themeButton.title = `Theme: ${label}`;
    themeButton.setAttribute(
      "aria-label",
      `Change color theme. Current theme: ${label}`
    );
  }

  try {
    localStorage.setItem("ishant-portfolio-theme", theme);
  } catch (error) {
    console.warn("Could not save theme preference.");
  }

  // Update browser theme color.
  const themeColor = document.querySelector('meta[name="theme-color"]');

  if (themeColor) {
    themeColor.content =
      theme === "dark" ? "#111318" : "#f5f5f2";
  }
}

themeButton?.addEventListener("click", () => {
  const currentIndex = themeOrder.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % themeOrder.length;

  applyTheme(themeOrder[nextIndex]);
});

// Apply saved preference on page load.
applyTheme(currentTheme);


/* THEME CHANGE SUPPORT */

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

systemTheme.addEventListener?.("change", () => {
  if (currentTheme === "dark") {
    applyTheme("dark");
  }
});


/* SCROLL REVEAL ANIMATION */

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".section, .contact").forEach(element => {
    element.classList.add("fade-in");
    observer.observe(element);
  });

} else {
  document.querySelectorAll(".section, .contact").forEach(element => {
    element.classList.add("is-visible");
  });
}


/* DYNAMIC FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
