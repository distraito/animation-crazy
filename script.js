const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && window.anime) {
  window.anime({
    targets: ".hero h1",
    opacity: [0, 1],
    translateY: [45, 0],
    delay: 100,
    duration: 900,
    easing: "easeOutExpo"
  });

  window.anime({
    targets: ".hero-copy .eyebrow, .hero-intro, .hero-copy .text-link",
    opacity: [0, 1],
    translateY: [18, 0],
    delay: window.anime.stagger(120, { start: 450 }),
    duration: 700,
    easing: "easeOutQuart"
  });

  window.anime({
    targets: ".orb-one",
    translateX: [-25, 12, -25],
    translateY: [10, -18, 10],
    rotate: [-8, 8, -8],
    duration: 6500,
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine"
  });

  window.anime({
    targets: ".orb-two",
    translateX: [12, -20, 12],
    scale: [1, 1.08, 1],
    duration: 5200,
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine"
  });

  window.anime({
    targets: ".ribbon-one",
    rotate: [-28, -18, -28],
    duration: 4500,
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine"
  });

  window.anime({
    targets: ".spark",
    scale: [0.4, 1.2, 0.4],
    rotate: [0, 180, 360],
    delay: window.anime.stagger(220),
    duration: 2300,
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine"
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");

    if (!prefersReducedMotion && window.anime) {
      window.anime({
        targets: entry.target.querySelectorAll("h2, .project, .stat-row div"),
        opacity: [0, 1],
        translateY: [35, 0],
        delay: window.anime.stagger(90),
        duration: 800,
        easing: "easeOutExpo"
      });
    }
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section-heading, .about, .project-grid, .stat-row").forEach((element) => {
  observer.observe(element);
});

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  document.querySelector(".nav-links").classList.toggle("open", !expanded);
});
