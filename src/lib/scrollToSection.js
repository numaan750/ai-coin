function waitForScrollToSettle() {
  return new Promise((resolve) => {
    let settleTimer;
    const timeoutTimer = window.setTimeout(finish, 3000);

    function finish() {
      window.clearTimeout(settleTimer);
      window.clearTimeout(timeoutTimer);
      window.removeEventListener("scroll", handleScroll);
      resolve();
    }

    function handleScroll() {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(finish, 180);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    settleTimer = window.setTimeout(finish, 180);
  });
}

export async function scrollToSection(sectionId) {
  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  await document.fonts.ready;
  await new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(resolve);
    });
  });

  const section = document.getElementById(sectionId);
  if (!section) return;

  const alignSection = (behavior = "smooth") => {
    const targetTop =
      window.scrollY + section.getBoundingClientRect().top;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior,
    });
  };

  const contactLoader = section.querySelector("[data-contact-loaded='false']");
  let contactLoaded;

  if (sectionId === "contact" && contactLoader) {
    contactLoaded = new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (contactLoader.dataset.contactLoaded === "true") {
          observer.disconnect();
          resolve();
        }
      });

      observer.observe(contactLoader, {
        attributes: true,
        attributeFilter: ["data-contact-loaded"],
      });
    });

    window.dispatchEvent(new Event("coinora:load-contact"));
    await contactLoaded;
  }

  document.documentElement.dataset.sectionNavigation = "true";
  window.dispatchEvent(new Event("coinora:section-navigation-start"));
  alignSection();

  await waitForScrollToSettle();
  await new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(resolve);
    });
  });
  alignSection("instant");
  delete document.documentElement.dataset.sectionNavigation;
}
