(function () {
  const root = document.documentElement;
  root.classList.add("nav-js");

  function closeHeader(header, toggle) {
    header.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function enhanceHeader(header) {
    const nav = header.querySelector(".nav-links");
    if (!nav || header.querySelector(".nav-toggle")) {
      return;
    }

    const navId = nav.id || "site-navigation";
    nav.id = navId;

    const toggle = document.createElement("button");
    toggle.className = "nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-controls", navId);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Toggle site navigation");
    toggle.innerHTML = '<span aria-hidden="true"></span>';

    header.insertBefore(toggle, nav);

    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeHeader(header, toggle);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeHeader(header, toggle);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".site-header").forEach(enhanceHeader);
  });
})();
