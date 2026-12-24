const menuButton = document.querySelector("#menuButton");
const closeButton = document.querySelector("#closeButton");
const sideMenu = document.querySelector("#sideMenu");

menuButton.addEventListener("click", () => {
  sideMenu.classList.add("open");
});

closeButton.addEventListener("click", () => {
  sideMenu.classList.remove("open");
});
