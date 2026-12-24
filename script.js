const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const theme = document.getElementById("theme");

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
});

nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));

theme.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
});
