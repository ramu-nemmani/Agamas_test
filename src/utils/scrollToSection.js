export function scrollToSectionById(sectionId, behavior = "smooth") {
  if (!sectionId) return;
  const target = document.getElementById(sectionId);
  if (!target) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 72;
  const targetTop =
    target.getBoundingClientRect().top + window.scrollY - headerHeight;

  if (sectionId !== "library") {
    window.__agamasProgrammaticScrollUntil = performance.now() + 1400;
  }

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior,
  });
}
