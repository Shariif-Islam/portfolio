const portfolioConfig = {
  name: "A K M Shariful Islam",
  displayName: "Shariif Islam",
  initials: "SI",
  email: "islamshariif@gmail.com",
  phone: "+8801602722062",
  linkedin: "https://www.linkedin.com/in/shariif-islam-aa1862109/",
  github: "",
  location: "Dhaka, Bangladesh",
};

const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const themeIcon = document.querySelector(".theme-icon");
const menuToggle = document.querySelector(".menu-toggle");
const desktopNav = document.querySelector(".desktop-nav");

document.querySelectorAll("[data-profile-name]").forEach((element) => { element.textContent = portfolioConfig.displayName; });
document.querySelectorAll("[data-profile-initials]").forEach((element) => { element.textContent = portfolioConfig.initials; });
document.querySelectorAll("[data-profile-location]").forEach((element) => { element.textContent = portfolioConfig.location; });
const emailLink = document.querySelector("[data-contact-email]");
if (emailLink) {
  emailLink.href = `mailto:${portfolioConfig.email}`;
  const emailText = document.querySelector("[data-contact-email-text]");
  if (emailText) emailText.textContent = portfolioConfig.email;
}
document.querySelector("[data-contact-linkedin]").href = portfolioConfig.linkedin;
const phoneLink = document.querySelector("[data-contact-phone]");
if (phoneLink) {
  phoneLink.href = `tel:${portfolioConfig.phone.replace(/\s+/g, "")}`;
  const phoneText = document.querySelector("[data-contact-phone-text]");
  if (phoneText) phoneText.textContent = portfolioConfig.phone;
}
const githubLink = document.querySelector("[data-contact-github]");
if (githubLink) {
  if (portfolioConfig.github) githubLink.href = portfolioConfig.github;
  else githubLink.remove();
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") body.classList.add("light");

function updateThemeControl() {
  const isLight = body.classList.contains("light");
  themeLabel.textContent = isLight ? "Dark" : "Light";
  themeIcon.textContent = isLight ? "◑" : "◐";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("portfolio-theme", body.classList.contains("light") ? "light" : "dark");
  updateThemeControl();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  desktopNav.classList.toggle("nav-open", !isOpen);
});

desktopNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    desktopNav.classList.remove("nav-open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
updateThemeControl();
