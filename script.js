/* ── Navbar ──────────────────────────────────────────────── */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("shrunk", window.scrollY > 40);
});

/* ── Mobile Nav ──────────────────────────────────────────── */
document
  .getElementById("hamburgerBtn")
  .addEventListener("click", () =>
    document.getElementById("mobileNav").classList.add("open"),
  );
document
  .getElementById("navClose")
  .addEventListener("click", () =>
    document.getElementById("mobileNav").classList.remove("open"),
  );
document
  .querySelectorAll(".mobile-link")
  .forEach((l) =>
    l.addEventListener("click", () =>
      document.getElementById("mobileNav").classList.remove("open"),
    ),
  );

/* ── Typewriter ──────────────────────────────────────────── */
(function () {
  const el = document.getElementById("typewriter");
  const text = "Master of Business Administration";
  let i = 0;
  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, i === 1 ? 600 : 42);
    }
  }
  setTimeout(type, 800);
})();

/* ── Name underline ──────────────────────────────────────── */
setTimeout(
  () => document.getElementById("nameUnderline").classList.add("drawn"),
  400,
);

/* ── Stat Counters ───────────────────────────────────────── */
function animateCounter(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || "";
  const dur = 1800;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        statsObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 },
);
document
  .querySelectorAll(".stat-number")
  .forEach((el) => statsObserver.observe(el));

/* ── Scroll Reveal ───────────────────────────────────────── */
const revealObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.delay || 0;
        setTimeout(() => e.target.classList.add("visible"), +delay);
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
document
  .querySelectorAll(".reveal,.reveal-left")
  .forEach((el) => revealObs.observe(el));

/* ── Title underline draw ────────────────────────────────── */
const lineObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("drawn");
        lineObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 },
);
document.querySelectorAll(".title-line").forEach((l) => lineObs.observe(l));

/* ── Active nav on scroll ────────────────────────────────── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const navObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting)
        navLinks.forEach((l) =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + e.target.id,
          ),
        );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
);
sections.forEach((s) => navObs.observe(s));

/* ── Skill tags stagger ──────────────────────────────────── */
const tagObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".skill-tag").forEach((tag, i) => {
          setTimeout(() => tag.classList.add("tag-visible"), i * 55);
        });
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.2 },
);
document.querySelectorAll(".skill-category").forEach((c) => tagObs.observe(c));

/* ── Project card stagger zoom ───────────────────────────── */
const cardObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const cards = [
          ...document.querySelectorAll("#projectsGrid .project-card"),
        ];
        cards.forEach((c, i) =>
          setTimeout(() => c.classList.add("card-visible"), i * 100),
        );
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.05 },
);
const grid = document.getElementById("projectsGrid");
if (grid) cardObs.observe(grid);

/* ── Accordion ───────────────────────────────────────────── */
document.querySelectorAll(".cert-group-header").forEach((header) => {
  header.addEventListener("click", () => {
    const group = header.closest(".cert-group");
    const isOpen = group.classList.contains("open");
    // close all
    document
      .querySelectorAll(".cert-group")
      .forEach((g) => g.classList.remove("open"));
    // open clicked if it was closed
    if (!isOpen) group.classList.add("open");
  });
});

/* ── 3D Tilt on cards ────────────────────────────────────── */
document
  .querySelectorAll(".project-card,.offer-card,.job-card,.cert-badge")
  .forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(600px) rotateY(0) rotateX(0) translateZ(0)";
      card.style.transition = "transform 0.5s ease";
    });
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.1s ease";
    });
  });
