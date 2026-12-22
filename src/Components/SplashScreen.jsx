import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./SplashScreen.css";

const BRAND_TEXT = "THE AGAMAS";
const TAGLINE_TEXT = "Ancient Wisdom. Timeless Understanding.";

/**
 * Full-screen cinematic GSAP splash screen for The Agamas.
 * Renders above the homepage, plays a 4-scene reveal sequence,
 * and unmounts cleanly once the curtain transition completes.
 */
const SplashScreen = ({ onComplete }) => {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const taglineRef = useRef(null);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      onComplete?.();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Safety fallback so the homepage is never blocked indefinitely
    const safetyTimer = window.setTimeout(finish, 6500);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const chars = titleRef.current
        ? Array.from(titleRef.current.querySelectorAll(".agamas-splash__char"))
        : [];

      if (prefersReducedMotion) {
        const tl = gsap.timeline({ onComplete: finish });
        tl.to(glowRef.current, { opacity: 0.7, duration: 0.35, ease: "power2.out" })
          .to(chars, { opacity: 1, duration: 0.4, ease: "power2.out" }, "<")
          .to(lineRef.current, { opacity: 1, scaleX: 1, duration: 0.35 }, "<0.1")
          .to(taglineRef.current, { opacity: 1, duration: 0.35 }, "<0.1")
          .to(
            containerRef.current,
            { opacity: 0, duration: 0.45, ease: "power2.inOut" },
            "+=0.5"
          );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });

      // Scene 1: Ambient glow entrance
      tl.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 1.0, ease: "power2.out" }
      );

      // Scene 2: Staggered letter-by-letter brand reveal + settling letter-spacing
      tl.fromTo(
        chars,
        {
          opacity: 0,
          y: 22,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.045,
          ease: "power3.out",
        },
        "-=0.65"
      ).fromTo(
        titleRef.current,
        { letterSpacing: "0.34em" },
        { letterSpacing: "0.2em", duration: 1.25, ease: "power2.out" },
        "<"
      );

      // Decorative line drawing beneath the brand name
      tl.fromTo(
        lineRef.current,
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 0.75, ease: "power2.inOut" },
        "-=0.55"
      );

      // Scene 3: Tagline gentle fade-in and upward settle
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.35"
      );

      // Scene 4: Brief hold, then cinematic upward curtain reveal
      tl.to(
        contentRef.current,
        {
          opacity: 0,
          y: -18,
          scale: 0.98,
          duration: 0.55,
          ease: "power2.in",
        },
        "+=0.75"
      ).to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.25"
      );
    }, containerRef);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = previousOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="agamas-splash"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to The Agamas"
    >
      <div ref={glowRef} className="agamas-splash__glow" aria-hidden="true" />

      <div ref={contentRef} className="agamas-splash__content">
        <h1 ref={titleRef} className="agamas-splash__title" aria-label={BRAND_TEXT}>
          {BRAND_TEXT.split("").map((char, index) => (
            <span
              key={index}
              className={`agamas-splash__char${
                char === " " ? " agamas-splash__char--space" : ""
              }`}
              aria-hidden="true"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <div ref={lineRef} className="agamas-splash__line" aria-hidden="true" />

        <p ref={taglineRef} className="agamas-splash__tagline">
          {TAGLINE_TEXT}
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
