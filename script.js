// Mente Acadêmica — JS puro: menu mobile, reveal on scroll, WhatsApp links

(function () {
  const WA_PHONE = "5571992262203"; // +55 71 99226-2203
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menuMobile");

  function buildWaLink(message) {
    const text = encodeURIComponent(message || "Oi! Vim pelo Mente Acadêmica e quero saber mais.");
    return `https://wa.me/${WA_PHONE}?text=${text}`;
  }

  // Set all .wa-link hrefs based on data-wa
  document.querySelectorAll(".wa-link").forEach((a) => {
    const msg = a.getAttribute("data-wa") || "";
    a.setAttribute("href", buildWaLink(msg));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  // Mobile menu toggle
  function toggleMenu(force) {
    const isOpen = force ?? burger.getAttribute("aria-expanded") === "false";
    burger.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const expanded = burger.getAttribute("aria-expanded") === "true";
      toggleMenu(!expanded);
    });

    // Close on link click
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });
  }

  // Reveal on scroll
  const els = Array.from(document.querySelectorAll(".reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  els.forEach((el) => io.observe(el));

  // Smooth close menu on resize
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 860 && burger) {
      burger.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
      document.body.style.overflow = "";
    }
  });
})();
