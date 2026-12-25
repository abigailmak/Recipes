const menuButton = document.querySelector("#menuButton");
const sideMenu = document.querySelector("#sideMenu");

if (menuButton && sideMenu) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = sideMenu.classList.toggle("open");

    menuButton.textContent = menuIsOpen ? "×" : "☰";
    menuButton.setAttribute(
      "aria-label",
      menuIsOpen ? "Close menu" : "Open menu"
    );
    menuButton.setAttribute("aria-expanded", menuIsOpen);
  });
}

const searchInput = document.querySelector("#recipeSearch");
const filterSelect = document.querySelector("#recipeFilter");
const recipeCards = document.querySelectorAll(".recipe-card");

function filterRecipes() {
  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedCategory = filterSelect
    ? filterSelect.value
    : "all";

  recipeCards.forEach((card) => {
    const cardText = card.textContent.toLowerCase();
    const cardCategory = card.dataset.category;

    const matchesSearch = cardText.includes(searchTerm);
    const matchesCategory =
      selectedCategory === "all" ||
      cardCategory === selectedCategory;

    card.style.display =
      matchesSearch && matchesCategory ? "block" : "none";
  });
}

if (searchInput) {
  searchInput.addEventListener("input", filterRecipes);
}

if (filterSelect) {
  filterSelect.addEventListener("change", filterRecipes);
}
