
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // SMOOTH SCROLLING
  // =====================================

  const sectionLinks = document.querySelectorAll('a[href^="#"]');

  sectionLinks.forEach((link) => {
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


  // =====================================
  // PROJECT FILTERING
  // =====================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  // Keep track of pending hide timers so quick clicks don't
  // cause cards to disappear after they've been selected again.
  const hideTimers = new Map();

  function showProject(item) {
    clearTimeout(hideTimers.get(item));
    hideTimers.delete(item);

    item.classList.remove("is-removed");

    // Allow the browser to display the card before fading it in.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        item.classList.remove("is-hidden");
      });
    });
  }

  function hideProject(item) {
    clearTimeout(hideTimers.get(item));

    item.classList.add("is-hidden");

    const timer = setTimeout(() => {
      if (item.classList.contains("is-hidden")) {
        item.classList.add("is-removed");
      }
    }, 350);

    hideTimers.set(item, timer);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

      // Update selected button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      // Get selected category
      const selectedCategory = button.dataset.filter;

      // Filter project cards
      projectItems.forEach((item) => {
        const itemCategory = item.dataset.category;

        const shouldShow =
          selectedCategory === "all" ||
          itemCategory === selectedCategory;

        if (shouldShow) {
          showProject(item);
        } else {
          hideProject(item);
        }
      });

    });
  });

});
