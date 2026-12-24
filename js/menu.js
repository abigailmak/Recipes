const menuButton = document.querySelector("#menuButton");
const sideMenu = document.querySelector("#sideMenu");

menuButton.addEventListener("click", () => {
  const menuIsOpen = sideMenu.classList.toggle("open");

  menuButton.textContent = menuIsOpen ? "×" : "☰";
  menuButton.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
  menuButton.setAttribute("aria-expanded", menuIsOpen);
});
