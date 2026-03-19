(function () {
  const toggle = document.querySelector(".nav__toggle");
  const nav = document.querySelector(".nav__links");

  if (!toggle || !nav) return;

  const navLinks = nav.querySelectorAll("a");
  const BREAKPOINT = 768;

  function openMenu() {
    toggle.setAttribute("aria-expanded", "true");
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);
  }

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");

    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("click", onOutsideClick);
  }

  function toggleMenu() {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  }

  function onKeyDown(e) {
    if (e.key === "Escape") closeMenu();
  }

  function onOutsideClick(e) {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  }

  toggle.addEventListener("click", toggleMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= BREAKPOINT) {
        closeMenu();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > BREAKPOINT) {
      closeMenu();
    }
  });
})();
