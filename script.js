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

document.addEventListener("click", event => {
  if (
    nav?.classList.contains("open") &&
    !nav.contains(event.target) &&
    !menuButton?.contains(event.target)
  ) {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  }
});

/* PROJECT LINKS */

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

/* THEME SWITCHER */

const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");

const themeOrder = ["dark", "light"];
const themeSymbols = {
  dark: "☾",
  light: "☼"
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

  if (themeLabel) themeLabel.textContent = label;
  if (themeIcon) themeIcon.textContent = themeSymbols[theme];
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

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = theme === "dark" ? "#0b0e16" : "#eef1f7";
  }
}

themeButton?.addEventListener("click", () => {
  const nextIndex = (themeOrder.indexOf(currentTheme) + 1) % themeOrder.length;
  applyTheme(themeOrder[nextIndex]);
});

applyTheme(currentTheme);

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
  }, { threshold: 0.1 });

  document.querySelectorAll(".section, .contact, .intro-main, .intro-aside").forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
  });
} else {
  document.querySelectorAll(".section, .contact, .intro-main, .intro-aside").forEach(el => {
    el.classList.add("is-visible");
  });
}

/* SPATIAL 3D TILT + SPECULAR HIGHLIGHT (Desktop pointer only) */

const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (!reduceMotion && supportsFinePointer) {
  document.querySelectorAll("[data-tilt]").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -2.2;
      const rotateY = ((x - centerX) / centerX) * 2.2;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* DYNAMIC FOOTER YEAR */

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
