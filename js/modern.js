document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filters = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".catalog-card");
  const search = document.getElementById("catalogSearch");
  const empty = document.querySelector(".catalog-empty");
  let activeFilter = "all";
  function applyCatalogFilter() {
    const term = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;
    cards.forEach(function (card) {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchText = ((card.dataset.search || "") + " " + card.innerText).toLowerCase();
      const searchMatch = !term || searchText.includes(term);
      const show = categoryMatch && searchMatch;
      card.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter;
      filters.forEach(function (item) { item.classList.toggle("active", item === button); });
      applyCatalogFilter();
    });
  });
  if (search) search.addEventListener("input", applyCatalogFilter);
});
