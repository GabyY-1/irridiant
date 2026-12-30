document.querySelectorAll(".member-card").forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        if (card.classList.contains("is-flying")) return;
        card.classList.add("is-flying");
        card.addEventListener("animationend", () => card.classList.remove("is-flying"), { once: true });
      });
    });
  


    (() => {
      const button = document.querySelector(".nav-toggle");
      const panel = document.querySelector("#mobile-navigation");
      if (!button || !panel) return;
      const closeMenu = () => {
        button.setAttribute("aria-expanded", "false");
        panel.hidden = true;
        button.setAttribute("aria-label", "Ouvrir la navigation");
      };
      button.addEventListener("click", () => {
        const opening = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(opening));
        panel.hidden = !opening;
        button.setAttribute("aria-label", opening ? "Fermer la navigation" : "Ouvrir la navigation");
      });
      panel.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
      document.addEventListener("keydown", event => { if (event.key === "Escape") { closeMenu(); button.focus(); } });
      document.addEventListener("click", event => { if (!button.contains(event.target) && !panel.contains(event.target)) closeMenu(); });
    })();
