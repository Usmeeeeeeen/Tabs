let tabs = document.querySelectorAll(".tab-nav__btn");
let contents = document.querySelectorAll(".tab-body__content");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    contents[index].classList.add("active");

  });
});