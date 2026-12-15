function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const isOpen = menu.classList.toggle("open");
  icon.classList.toggle("open");
  icon.setAttribute("aria-expanded", String(isOpen));
  icon.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  menu.inert = !isOpen;
}

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-links");
  if (menu) {
    menu.inert = true;
  }
});
