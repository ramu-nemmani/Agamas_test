// Flexible paper renderer for the 3D hero book.
// Renders curved 3D paper bands only during a page turn.

const active = new Map();
const PI = Math.PI;
const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const ease = (t) => (1 - Math.cos(PI * t)) / 2;
const motionOff = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.body.classList.contains("motion-paused");

const number = (s, fallback = 0) => {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : fallback;
};

function geometry(width, count, turnedAngle, frontZ, backZ, progress, hero = false) {
  const p = clamp(progress);
  const base = turnedAngle * p;
  const bend = hero
    ? 1.65 * Math.sin(PI * p)
    : 1.9 * Math.pow(Math.sin(PI * p), 0.9);
  const length = width / count;
  const points = [];
  let x = 0;
  let z = frontZ + (backZ - frontZ) * p;

  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const angle = base + bend * (0.5 - u);
    const dim =
      Math.sin(PI * p) *
      (0.035 + 0.29 * Math.pow(Math.abs(Math.sin(angle)), 1.35));
    points.push({ x, z, angle, dim });
    x += Math.cos(angle) * length;
    z -= Math.sin(angle) * length;
  }
  return points;
}

export function preparePageCurl(sheet, direction) {
  if (!sheet || motionOff() || document.hidden) return null;
  const book = sheet.parentElement;
  if (!book || active.has(book)) return null;

  const sourceFront = sheet.querySelector(".leaf-front,.library-toc-front");
  const sourceBack = sheet.querySelector(".leaf-back,.library-toc-back");
  if (!sourceFront || !sourceBack) return null;

  const w = sheet.offsetWidth;
  const h = sheet.offsetHeight;
  if (!(w > 0 && h > 0)) return null;

  const css = getComputedStyle(sheet);
  const hero = sheet.classList.contains("book-turning-page");
  const prop = (key) => css.getPropertyValue(key);
  const base = number(prop(hero ? "--half-depth" : "--lib-half"));
  const frontZ = base + number(prop(hero ? "--sheet-front" : "--paper-front"));
  const backZ = base + number(prop(hero ? "--sheet-back" : "--paper-back"));
  const angle = (number(prop(hero ? "--sheet-angle" : "--paper-angle"), -174) * PI) / 180;
  const count = window.matchMedia("(pointer: coarse)").matches
    ? 16
    : w < 155
    ? 18
    : 28;
  const step = w / count;

  const shell = document.createElement("div");
  shell.className = "curl-sheet";
  shell.setAttribute("aria-hidden", "true");
  shell.style.left = sheet.offsetLeft + "px";
  shell.style.top = sheet.offsetTop + "px";
  shell.style.width = w + "px";
  shell.style.height = h + "px";
  shell.style.setProperty("--curl-page-width", w + "px");
  shell.style.setProperty("--curl-page-height", h + "px");

  const fragment = document.createDocumentFragment();
  const strips = [];

  for (let i = 0; i < count; i++) {
    const strip = document.createElement("div");
    const start = i * step;
    // Generous sub-pixel overlap prevents anti-aliasing seam lines on HiDPI/fractional displays.
    const overlap = i === count - 1 ? 0 : 1.15;
    const bandWidth = step + overlap;
    strip.className = "curl-strip";
    strip.style.width = bandWidth + "px";

    for (const [face, kind, offset] of [
      [sourceFront, "front", start],
      [sourceBack, "back", w - start - bandWidth],
    ]) {
      const skin = document.createElement("div");
      skin.className = "curl-strip-face curl-strip-" + kind;
      const copy = face.cloneNode(true);
      copy.classList.add("curl-page-copy");
      copy.removeAttribute("data-book-turn");
      copy.removeAttribute("data-library-turn");
      copy.removeAttribute("data-toc-page");
      copy.style.setProperty("--curl-offset", -offset + "px");
      skin.appendChild(copy);
      strip.appendChild(skin);
    }
    fragment.appendChild(strip);
    strips.push(strip);
  }

  shell.appendChild(fragment);

  let progress = 0;
  let frame = 0;
  let ended = false;
  let settling = false;

  const render = (value) => {
    if (ended) return;
    progress = clamp(value);
    const p = direction > 0 ? progress : 1 - progress;
    const points = geometry(w, count, angle, frontZ, backZ, p, hero);
    for (let i = 0; i < count; i++) {
      const point = points[i];
      const strip = strips[i];
      strip.style.transform = `translate3d(${point.x.toFixed(3)}px,0,${point.z.toFixed(
        3
      )}px) rotateY(${point.angle.toFixed(6)}rad)`;
      strip.style.setProperty("--curl-dim", point.dim.toFixed(3));
    }
  };

  const cleanup = () => {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(frame);
    shell.remove();
    sheet.classList.remove("is-curl-source");
    book.classList.remove("is-paper-turning");
    if (active.get(book) === controller) active.delete(book);
  };

  const controller = {
    get progress() {
      return progress;
    },
    get settling() {
      return settling;
    },
    set(value) {
      if (!settling) render(value);
    },
    finish(commit = true) {
      if (ended || settling) return;
      settling = true;
      const from = progress;
      const to = commit ? 1 : 0;
      const released = from > 0;
      const duration = released
        ? Math.max(180, (hero ? 790 : 650) * Math.abs(to - from))
        : hero
        ? 720
        : 820;
      let started = null;
      function tick(now) {
        if (ended) return;
        if (started === null) started = now;
        const t = clamp((now - started) / duration);
        const fraction = released
          ? Math.sin((t * PI) / 2)
          : hero
          ? t * t * (3 - 2 * t)
          : ease(t);
        render(from + (to - from) * fraction);
        if (t < 1) frame = requestAnimationFrame(tick);
        else cleanup();
      }
      if (motionOff() || document.hidden) {
        cleanup();
        return;
      }
      frame = requestAnimationFrame(tick);
    },
    cancel: cleanup,
  };

  active.set(book, controller);
  book.appendChild(shell);
  sheet.classList.add("is-curl-source");
  book.classList.add("is-paper-turning");
  render(0);
  return controller;
}

export function cancelPageCurl(book) {
  active.get(book)?.cancel();
}

export function cancelAllPageCurls() {
  Array.from(active.values()).forEach((controller) => controller.cancel());
}

export function isPageCurlBusy(book) {
  return active.has(book);
}
