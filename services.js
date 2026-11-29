const showcase = document.querySelector("#services");
const tabList = showcase.querySelector(".service-tabs");
const tabs = [...tabList.querySelectorAll("button")];
const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const indicator = document.createElement("span");
indicator.className = "service-tab-indicator";
indicator.setAttribute("aria-hidden", "true");
tabList.prepend(indicator);
let selected = 0;
let animations = [];
function stopAnimations() {
  animations.forEach((animation) => animation.cancel());
  animations = [];
}
function positionIndicator() {
  const padding = parseFloat(getComputedStyle(tabList).paddingLeft);
  indicator.style.width = `${tabs[selected].offsetWidth}px`;
  indicator.style.transform = `translateX(${tabs[selected].offsetLeft - padding}px)`;
}
function select(index, animate = true) {
  if (animate && index === selected) return;
  stopAnimations();
  selected = index;
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
  positionIndicator();
  if (!animate || reduced.matches) return;
  const photo = panels[index].querySelector(".service-feature-photo");
  const copy = panels[index].querySelector(".service-feature-copy");
  animations = [
    photo.animate(
      [
        { clipPath: "inset(0 10% 0 0)", opacity: 0.65 },
        { clipPath: "inset(0)", opacity: 1 },
      ],
      { duration: 550, easing: "cubic-bezier(.16,1,.3,1)" },
    ),
    copy.animate(
      [
        { opacity: 0.25, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 400, easing: "cubic-bezier(.16,1,.3,1)" },
    ),
  ];
}
tabList.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener("click", () => select(index));
  tab.addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabs.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
            tabs.length;
    select(next);
    tabs[next].focus();
  });
});
tabList.hidden = false;
showcase.classList.add("is-interactive");
select(0, false);
new ResizeObserver(positionIndicator).observe(tabList);
reduced.addEventListener("change", () => {
  if (reduced.matches) stopAnimations();
});
