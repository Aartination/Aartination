const projects = {
  "dot-key": {
    title: "Dot & Key",
    category: "Product photography / 2024",
    image: "assets/dot-key.webp",
    alt: "Dot & Key serum bottle balanced on textured stone",
    description: "A personal product photography study. A narrow beam of light brings out the label and contrasts the smooth bottle with the rough texture of stone.",
    tools: ["Canon EOS 1500D", "Lightroom", "Photoshop"],
    link: "https://www.behance.net/gallery/212776401/Product-Photography",
    action: "View on Behance"
  },
  obscure: {
    title: "Obscure",
    category: "Graphic design / 2021–25",
    image: "assets/obscure.webp",
    alt: "Obscure poster featuring a blurred portrait against a vivid circular backdrop",
    description: "An exploration of blur, color and typography from a collection of print posters, social graphics and visual identities.",
    tools: ["Photoshop", "Illustrator", "Lightroom", "Figma"],
    link: "https://www.behance.net/gallery/226916633/Graphic-Designs",
    action: "View on Behance"
  },
  fmc: {
    title: "FMC Logo Revamp",
    category: "Brand identity / 2024–25",
    image: "assets/fmc.webp",
    alt: "Film & Media Club clapperboard logo in white and yellow",
    description: "A redesigned mark for the Film & Media Club at Indraprastha Engineering College. The clapperboard brings the club’s film, photography and storytelling work together.",
    tools: ["Illustrator", "Photoshop", "Figma"],
    link: "https://fmc.ipec.org.in/",
    action: "Visit the club"
  },
  dandiya: {
    title: "Dandiya Evening",
    category: "Portrait photography / 2024",
    image: "assets/dandiya.webp",
    alt: "Candid portrait from the college Dandiya celebration",
    description: "A candid portrait series from the college Dandiya evening, photographed for the Film & Media Club and edited in Lightroom.",
    tools: ["Canon EOS 1500D", "Lightroom", "Photoshop"],
    link: "https://www.behance.net/gallery/214537635/PORTRAIT-PHOTOGRAPHY-LIGHTROOM-EDITS",
    action: "View on Behance"
  },
  phone: {
    title: "Pick Up the Phone",
    category: "Music video / Acting",
    image: "assets/pick-up-the-phone.webp",
    alt: "Pick Up the Phone music video poster showing the cast",
    description: "A featured performance in a music video by the Film & Media Club at IPEC.",
    tools: ["Acting", "Performance"],
    link: "https://www.youtube.com/watch?v=gEkrDJQOuuU",
    action: "Watch on YouTube"
  }
};

const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  try { localStorage.setItem("aartination-theme", theme); } catch {}
}

try {
  const saved = localStorage.getItem("aartination-theme");
  if (saved === "light" || saved === "dark") setTheme(saved);
} catch {}

themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const time = document.querySelector("#local-time");
const timeFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
});
function updateTime() {
  const now = new Date();
  time.textContent = timeFormat.format(now);
  time.dateTime = now.toISOString();
}
updateTime();
setInterval(updateTime, 15000);

const cards = [...document.querySelectorAll(".project-card")];
const filters = [...document.querySelectorAll("[data-filter]")];
const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");

filters.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  let visible = 0;
  cards.forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
    if (!card.hidden) visible++;
  });
  grid.classList.toggle("filtered", filter !== "all");
  count.textContent = `${String(visible).padStart(2, "0")} ${visible === 1 ? "project" : "projects"}`;
}));

const dialog = document.querySelector("#project-dialog");
let opener;
cards.forEach(card => card.addEventListener("click", () => {
  const project = projects[card.dataset.project];
  if (!project) return;
  opener = card;
  const image = document.querySelector("#dialog-image");
  image.src = project.image;
  image.alt = project.alt;
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  const tools = document.querySelector("#dialog-tools");
  tools.replaceChildren(...project.tools.map(tool => {
    const item = document.createElement("li");
    item.textContent = tool;
    return item;
  }));
  const link = document.querySelector("#dialog-link");
  link.href = project.link;
  link.textContent = `${project.action} ↗`;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => opener?.focus());

const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
function updateNavigation() {
  const threshold = document.querySelector(".site-header").offsetHeight + 80;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) active = index;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
  navLinks.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
let pending = false;
window.addEventListener("scroll", () => {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { updateNavigation(); pending = false; });
}, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();
