import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Play, X } from "lucide-react";
import hero1Img from "../assets/hero-1.jpg";
import hero2Img from "../assets/hero-2.jpg";
import hero3Img from "../assets/hero-3.jpg";

const SUTRA_QUOTES = [
  {
    en: "“Thus have I heard. At one time…”",
    zh: "「如是我聞。一時佛住……」",
  },
  {
    en: "“Mindfulness is the path to stillness.”",
    zh: "「正念之道，趣向寂靜。」",
  },
  {
    en: "“Peace comes from within; do not seek it without.”",
    zh: "「內心清淨，不假外求。」",
  },
  {
    en: "“In clarity of mind, all things are seen as they are.”",
    zh: "「心明如鏡，如實知見。」",
  },
];

/**
 * Accessible introduction video modal with backdrop blur, scale-in animation,
 * ESC / click-outside dismissal, focus trap, and focus restoration.
 */
const IntroVideoModal = ({ isOpen, onClose, triggerRef }) => {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/60 backdrop-blur-md hero-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl rounded-3xl bg-cream border border-hairline shadow-2xl overflow-hidden hero-modal-panel"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-hairline bg-alabaster/60">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-terracotta">
              The Agamas · Introduction
            </p>
            <h2 id="intro-modal-title" className="font-serif text-lg sm:text-xl text-ink">
              A Quiet Digital Sanctuary
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close introduction video"
            className="w-10 h-10 rounded-full bg-white border border-hairline text-ink hover:border-ink hover:bg-alabaster transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-video w-full bg-ink">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
            title="The Agamas Introduction Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

const HeroSection = ({ onOpenReadingRoom }) => {
  const sectionRef = useRef(null);
  const primaryCtaRef = useRef(null);
  const videoTriggerRef = useRef(null);

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isZhPreview, setIsZhPreview] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const [parallax, setParallax] = useState({ x: 0, y: 0, scrollY: 0 });
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse)");

    const updatePrefs = () => {
      setReducedMotion(motionQuery.matches);
      setIsTouchDevice(touchQuery.matches || "ontouchstart" in window);
    };
    updatePrefs();

    motionQuery.addEventListener("change", updatePrefs);
    touchQuery.addEventListener("change", updatePrefs);

    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      motionQuery.removeEventListener("change", updatePrefs);
      touchQuery.removeEventListener("change", updatePrefs);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Rotate sutra-style quote every ~5s
  useEffect(() => {
    if (reducedMotion || isTabHidden) return;
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % SUTRA_QUOTES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reducedMotion, isTabHidden]);

  // Scroll parallax + scroll cue fade-out
  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setHasScrolled(y > 24);
        if (!reducedMotion) {
          setParallax((prev) => ({ ...prev, scrollY: Math.min(y, 600) }));
        }
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleSectionMouseMove = (e) => {
    if (reducedMotion || isTouchDevice || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;

    setSpotlight({ x: relX, y: relY, active: true });

    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax((prev) => ({
      ...prev,
      x: normX * 20,
      y: normY * 20,
    }));
  };

  const handleSectionMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
    setParallax((prev) => ({ ...prev, x: 0, y: 0 }));
  };

  const handleCtaMouseMove = (e) => {
    if (reducedMotion || isTouchDevice || !primaryCtaRef.current) return;
    const rect = primaryCtaRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    setMagnetic({
      x: Math.max(-8, Math.min(8, offsetX * 0.2)),
      y: Math.max(-8, Math.min(8, offsetY * 0.2)),
    });
  };

  const handleCtaMouseLeave = () => {
    setMagnetic({ x: 0, y: 0 });
  };

  const scrollOffset = reducedMotion ? 0 : parallax.scrollY * 0.035;
  const activeQuote = SUTRA_QUOTES[quoteIndex];

  return (
    <section
      ref={sectionRef}
      className="hero-viewport-fit relative overflow-hidden lg:flex lg:items-center py-[clamp(12px,3vh,32px)] px-5 sm:px-8"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-[clamp(12px,2.2vh,28px)]">
          {/* Pill Badge */}
          <div className="hero-reveal hero-reveal-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-marigold/75 border border-warmGold/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] text-[11px] font-semibold tracking-[0.14em] uppercase text-ink">
            <span className="relative flex h-2 w-2">
              {!reducedMotion && (
                <span className="hero-badge-pulse absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta" />
            </span>
            Ancient wisdom · Reimagined
          </div>

          {/* Headline with viewport-height-aware clamp() & animated brush underline */}
          <h1 className="hero-reveal hero-reveal-2 font-serif text-[clamp(2.25rem,min(4.6vw,7.2vh),4.25rem)] font-normal tracking-[-0.01em] text-ink leading-[1.06]">
            Reviving 2,500 Years of{" "}
            <span className="relative inline-block italic text-terracotta">
              Ancient Wisdom
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                preserveAspectRatio="none"
                className="absolute left-0 -bottom-1.5 w-full h-3 text-terracotta/50 pointer-events-none"
              >
                <path
                  d="M3 10.5C68 3.5 198 2.5 277 8.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="hero-underline-draw"
                />
              </svg>
            </span>{" "}
            for the Modern Era.
          </h1>

          {/* Author */}
          <div className="hero-reveal hero-reveal-3 text-sm sm:text-base font-medium text-ink/90">
            By Datuk Dr. Lim Siow Jin{" "}
            <span className="text-muted font-normal">(Acharya Nagajiva)</span>
          </div>

          {/* Subtext */}
          <p className="hero-reveal hero-reveal-3 text-base sm:text-[1.0625rem] text-[#68645C] leading-[1.65] max-w-[52ch]">
            Discover the timeless teachings of the Agamas, brought into the
            digital age for generations to come.
          </p>

          {/* CTAs */}
          <div className="hero-reveal hero-reveal-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
            <button
              ref={primaryCtaRef}
              type="button"
              onClick={onOpenReadingRoom}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-terracotta text-white hover:bg-terracottaDark transition-colors duration-200 text-sm font-semibold px-7 py-3.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              {/* Subtle shimmer sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
              />
              <span className="relative">Explore the Agamas</span>
              <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              ref={videoTriggerRef}
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="group inline-flex items-center justify-center gap-3 bg-white/95 text-ink border border-hairline hover:border-terracotta hover:bg-white transition-all duration-200 text-sm font-semibold px-6 py-3.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span className="relative w-6 h-6 rounded-full bg-emeraldDeep text-white flex items-center justify-center">
                {!reducedMotion && (
                  <span className="hero-play-ring absolute inset-0 rounded-full border border-emeraldDeep/40" />
                )}
                <Play className="w-3 h-3 ml-0.5 fill-current" />
              </span>
              Discover our journey
            </button>
          </div>

          {/* Trust Row: single row on desktop, uniform cream chips, no "|" separators */}
          <div className="hero-reveal hero-reveal-5 pt-4 border-t border-hairline/80 w-full flex flex-wrap lg:flex-nowrap items-center gap-2 text-xs text-muted font-medium">
            <span className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-cream/90 border border-hairline whitespace-nowrap hover:-translate-y-0.5 hover:border-warmGold/70 hover:text-ink transition-all duration-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emeraldDeep shrink-0" />
              Sunyatee International Foundation
            </span>
            <span className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-cream/90 border border-hairline whitespace-nowrap hover:-translate-y-0.5 hover:border-warmGold/70 hover:text-ink transition-all duration-200">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
              Zero Ads · Always Free
            </span>
            <span className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-cream/90 border border-hairline whitespace-nowrap hover:-translate-y-0.5 hover:border-warmGold/70 hover:text-ink transition-all duration-200">
              <span className="w-1.5 h-1.5 rounded-full bg-indigoNight shrink-0" />
              Dual EN &amp; Classical 中文
            </span>
          </div>
        </div>

        {/* Right Image Collage */}
        <div className="hero-reveal hero-reveal-6 lg:col-span-6 relative lg:max-h-[72svh] flex items-center">
          <div className="relative w-full grid grid-cols-12 gap-4 lg:gap-[18px] items-stretch">
            {/* Large Left Image */}
            <div className="col-span-7">
              <div className="group relative h-full min-h-[300px] lg:h-[min(66svh,540px)] rounded-[24px] overflow-hidden border border-cream/70 shadow-[0_18px_40px_-14px_rgba(201,82,36,0.16),0_8px_20px_-8px_rgba(20,20,19,0.1)] hover:shadow-[0_22px_48px_-12px_rgba(201,82,36,0.22)] transition-shadow duration-500 bg-alabaster">
                <img
                  src={hero1Img}
                  alt="Classical Buddhist manuscripts and bound volumes in warm light"
                  width={640}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-marigold/20"
                />
              </div>
            </div>

            {/* Two Stacked Small Images */}
            <div className="col-span-5 flex flex-col gap-4 lg:gap-[18px]">
              <div className="flex-1">
                <div className="group relative h-full min-h-[140px] lg:h-[calc(min(33svh,270px)-9px)] rounded-[24px] overflow-hidden border border-cream/70 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.12)] hover:shadow-[0_18px_36px_-10px_rgba(201,82,36,0.18)] transition-shadow duration-500 bg-alabaster">
                  <img
                    src={hero2Img}
                    alt="Open classical scripture pages resting in quiet study"
                    width={480}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/15 via-transparent to-warmGold/20"
                  />
                </div>
              </div>

              <div className="hidden sm:block flex-1">
                <div className="group relative h-full min-h-[140px] lg:h-[calc(min(33svh,270px)-9px)] rounded-[24px] overflow-hidden border border-cream/70 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.12)] hover:shadow-[0_18px_36px_-10px_rgba(201,82,36,0.18)] transition-shadow duration-500 bg-alabaster">
                  <img
                    src={hero3Img}
                    alt="Digital tablet displaying dual-language Agama reading room"
                    width={480}
                    height={360}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/15 via-transparent to-marigold/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Sanctuary Card anchored at bottom-left overlap of large image */}
          <div
            className={`mt-4 sm:mt-0 sm:absolute sm:bottom-3 sm:-left-3 bg-emeraldDeep/90 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-xl border border-warmGold/45 max-w-[300px] ${!reducedMotion ? "hero-float-card" : ""
              }`}
          >
            <p className="text-[10px] uppercase tracking-[0.16em] text-warmGold font-semibold mb-0.5">
              Open Digital Sanctuary
            </p>
            <p className="text-xs sm:text-[13px] font-medium leading-snug text-cream">
              100% Free · Chapter-by-Chapter ·{" "}
              <button
                type="button"
                onMouseEnter={() => setIsZhPreview(true)}
                onMouseLeave={() => setIsZhPreview(false)}
                onFocus={() => setIsZhPreview(true)}
                onBlur={() => setIsZhPreview(false)}
                onClick={() => setIsZhPreview((prev) => !prev)}
                aria-label="Toggle sample reading preview between English and Chinese"
                className="underline decoration-warmGold/70 underline-offset-4 hover:text-warmGold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warmGold rounded px-0.5"
              >
                EN / 中文
              </button>
            </p>
            <div className="mt-1.5 pt-1.5 border-t border-white/15 text-[11px] text-cream/90 min-h-[1.25rem] relative overflow-hidden">
              <span
                className={`block transition-all duration-500 ${isZhPreview
                  ? "opacity-0 -translate-y-1 absolute inset-x-0"
                  : "opacity-100 translate-y-0"
                  }`}
              >
                {activeQuote.en}
              </span>
              <span
                className={`block font-zh transition-all duration-500 ${isZhPreview
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-1 absolute inset-x-0"
                  }`}
              >
                {activeQuote.zh}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex flex-col items-center gap-1 absolute bottom-2.5 left-1/2 -translate-x-1/2 text-muted/70 transition-opacity duration-500 pointer-events-none ${hasScrolled ? "opacity-0" : "opacity-100"
          }`}
      >
        <span className="text-[9px] uppercase tracking-[0.2em] font-medium">
          Scroll
        </span>
        <ChevronDown className="w-3.5 h-3.5 hero-scroll-cue" />
      </div>

      <IntroVideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        triggerRef={videoTriggerRef}
      />
    </section>
  );
};

export default HeroSection;
