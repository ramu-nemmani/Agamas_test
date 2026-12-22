import { useEffect, useRef } from "react";
import "./LandingSections.css";

const TESTIMONIALS = [
  {
    quote:
      "The Agamas website has completely transformed my morning reading routine. The translations are clear, respectful, and deeply resonant.",
    name: "Anjali P.",
    initial: "A",
    role: "Daily Reader",
  },
  {
    quote:
      "A treasure trove of ancient wisdom made accessible for the modern seeker. I find myself returning here whenever I need clarity and peace.",
    name: "Rohan K.",
    initial: "R",
    role: "Student of Philosophy",
  },
  {
    quote:
      "The careful organization of these sacred texts allows me to study chapter by chapter at my own pace. Truly a gift to the world.",
    name: "Meera S.",
    initial: "M",
    role: "Researcher",
  },
  {
    quote:
      "A valuable digital space for exploring Agamas and timeless wisdom.",
    name: "Vikram D.",
    initial: "V",
    role: "General Reader",
  },
];

const TestimonialsSection = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const originalCount = TESTIMONIALS.length;

    let width = 0;
    let step = 0;
    let x = 0;
    let frame = 0;
    let last = 0;
    let paused = reduceQuery.matches;
    let hover = false;
    let held = false;
    let visible = false;
    let until = 0;
    let move = null;

    const measure = () => {
      const cards = track.children;
      if (cards.length <= originalCount) return;
      step = cards[1].offsetLeft - cards[0].offsetLeft;
      width = cards[originalCount].offsetLeft - cards[0].offsetLeft;
      if (width <= 0) return;
      x = width + (track.clientWidth - cards[0].offsetWidth) * -0.5;
      move = null;
      track.scrollLeft = x;
    };

    const wrap = (v) => {
      if (!width) return v;
      return v < width * 0.5 ? v + width : v >= width * 1.5 ? v - width : v;
    };

    const tick = (now) => {
      frame = 0;
      if (!visible) return;
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;

      if (move) {
        const t = reduceQuery.matches ? 1 : Math.min(1, (now - move.start) / 520);
        x = move.from + move.distance * (1 - Math.pow(1 - t, 3));
        if (t === 1) move = null;
        track.scrollLeft = wrap(x);
      } else if (
        !paused &&
        !held &&
        !hover &&
        now > until &&
        !track.matches(":focus-visible")
      ) {
        x = wrap(x + dt * 0.024);
        track.scrollLeft = x;
      }

      frame = requestAnimationFrame(tick);
    };

    const jump = (direction) => {
      if (!step || !track.children[0]) return;
      const center = (track.clientWidth - track.children[0].offsetWidth) / 2;
      const from = track.scrollLeft;
      const dest = (Math.round((from + center) / step) + direction) * step - center;
      move = { from, distance: dest - from, start: performance.now() };
      until = performance.now() + 2400;
    };

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        jump(e.key === "ArrowRight" ? 1 : -1);
      }
    };

    const handlePointerEnter = (e) => {
      hover = e.pointerType === "mouse";
    };

    const handlePointerLeave = () => {
      hover = false;
    };

    const handlePointerDown = () => {
      held = true;
      move = null;
    };

    const release = () => {
      if (held) {
        held = false;
        until = performance.now() + 1800;
      }
    };

    const handleScroll = () => {
      if (!width) return;
      if (!move && Math.abs(track.scrollLeft - wrap(x)) > 1) {
        x = track.scrollLeft;
        until = performance.now() + 1800;
        const wrapped = wrap(x);
        if (wrapped !== x) {
          x = wrapped;
          track.scrollLeft = wrapped;
        }
      }
    };

    const handleReduceChange = () => {
      paused = reduceQuery.matches;
    };

    track.addEventListener("keydown", handleKeyDown);
    track.addEventListener("pointerenter", handlePointerEnter);
    track.addEventListener("pointerleave", handlePointerLeave);
    track.addEventListener("pointerdown", handlePointerDown);
    track.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    reduceQuery.addEventListener("change", handleReduceChange);

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    intersectionObserver.observe(section);

    measure();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      track.removeEventListener("keydown", handleKeyDown);
      track.removeEventListener("pointerenter", handlePointerEnter);
      track.removeEventListener("pointerleave", handlePointerLeave);
      track.removeEventListener("pointerdown", handlePointerDown);
      track.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      reduceQuery.removeEventListener("change", handleReduceChange);
    };
  }, []);

  return (
    <div className="agamas-study">
      <section id="readers" ref={sectionRef} aria-labelledby="reader-title">
        <div className="reader-heading">
          <div className="reader-tag">Reader Reflections</div>
          <h2 id="reader-title">
            How readers use <span>The Agamas</span> every day.
          </h2>
        </div>

        <div
          className="reader-track"
          tabIndex={0}
          role="region"
          aria-label="Reader testimonials"
          id="reader-track"
          ref={trackRef}
        >
          {[0, 1, 2].map((groupIdx) =>
            TESTIMONIALS.map((item) => (
              <figure
                key={`${groupIdx}-${item.name}`}
                aria-hidden={groupIdx > 0 ? "true" : undefined}
              >
                <span className="reader-glyph" aria-hidden="true">
                  “
                </span>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <span className="monogram" aria-hidden="true">
                    {item.initial}
                  </span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default TestimonialsSection;
