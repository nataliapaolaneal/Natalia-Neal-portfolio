document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      projectItems.forEach((project) => {
        const matches =
          selectedFilter === "all" ||
          project.dataset.category === selectedFilter;

        project.hidden = !matches;
      });
    });
  });
});
