// Smooth same-page navigation with explicit cancellation and reduced-motion support.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
// Keep the crop inside its own frame; a missing script never hides photography.
document
  .querySelectorAll(".destination > img, .holiday-story > img")
  .forEach((photo) => {
    const frame = document.createElement("div");
    frame.className = "photo-window";
    photo.before(frame);
    frame.append(photo);
  });
const header = document.querySelector(".site-header");
const sectionLinks = [
  ...document.querySelectorAll('#primary-nav a[href^="#"]:not(.button)'),
];
let headerFrame = 0;
function updateNavigation() {
  header.classList.toggle("is-scrolled", scrollY > 24);
  const boundary = header.offsetHeight + 100;
  let current;
  let currentTop = -Infinity;
  for (const link of sectionLinks) {
    const section = document.querySelector(link.getAttribute("href"));
    const top = section?.getBoundingClientRect().top;
    if (top <= boundary && top > currentTop) {
      current = link;
      currentTop = top;
    }
  }
  for (const link of sectionLinks) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  headerFrame = 0;
}
window.addEventListener(
  "scroll",
  () => {
    if (!headerFrame) headerFrame = requestAnimationFrame(updateNavigation);
  },
  { passive: true },
);
updateNavigation();
// One local arrival for the Kathmandu photograph; every image remains visible if JS fails.
const contactImage = document.querySelector(".contact-photo img");
if (contactImage && "IntersectionObserver" in window) {
  let arrival;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      if (reducedMotion.matches) return;
      arrival = contactImage.animate(
        [{ clipPath: "inset(0 12% 0 0)" }, { clipPath: "inset(0)" }],
        { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" },
      );
    },
    { threshold: 0.18 },
  );
  observer.observe(contactImage);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) arrival?.cancel();
  });
}
let scrollFrame = 0;
function cancelScroll() {
  cancelAnimationFrame(scrollFrame);
}
window.addEventListener("wheel", cancelScroll, { passive: true });
window.addEventListener("touchstart", cancelScroll, { passive: true });
window.addEventListener("pointerdown", cancelScroll, { passive: true });
window.addEventListener("keydown", (event) => {
  if (
    [
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      "Escape",
    ].includes(event.key)
  )
    cancelScroll();
});
reducedMotion.addEventListener("change", cancelScroll);
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    !link ||
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const hash = link.getAttribute("href");
  const target =
    hash === "#"
      ? document.documentElement
      : document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  cancelScroll();
  if (target.tagName === "DETAILS") target.open = true;
  const top =
    hash === "#"
      ? 0
      : Math.max(
          0,
          target.getBoundingClientRect().top +
            scrollY -
            document.querySelector(".site-header").offsetHeight -
            20,
        );
  history.pushState(null, "", hash);
  const start = scrollY;
  const distance = top - start;
  const duration = Math.min(1000, Math.max(450, Math.abs(distance) * 0.3));
  let began;
  function settleFocus() {
    if (hash === "#") return;
    const focusTarget =
      target.tagName === "DETAILS" ? target.querySelector("summary") : target;
    if (
      !focusTarget.hasAttribute("tabindex") &&
      focusTarget.tagName !== "SUMMARY"
    ) {
      focusTarget.setAttribute("tabindex", "-1");
      focusTarget.addEventListener(
        "blur",
        () => focusTarget.removeAttribute("tabindex"),
        { once: true },
      );
    }
    focusTarget.focus({ preventScroll: true });
  }
  if (reducedMotion.matches) {
    window.scrollTo({ top, behavior: "instant" });
    settleFocus();
    return;
  }
  function frame(time) {
    began ??= time;
    const progress = Math.min(1, (time - began) / duration);
    const eased = 1 - Math.pow(1 - progress, 4);
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (progress < 1) scrollFrame = requestAnimationFrame(frame);
    else settleFocus();
  }
  scrollFrame = requestAnimationFrame(frame);
});
