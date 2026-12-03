
document.addEventListener("DOMContentLoaded", () => {

  // 1. SMOOTH SCROLLING
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });


  // 2. PROJECT FILTERS
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

      // Update active filter button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      // Show or hide projects
      projectItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" ||
          itemCategory === selectedCategory;

        if (shouldShow) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

});
