import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import BookCover from "./common/BookCover";

/**
 * Clean, complete-sentence 2-line descriptions for known volumes.
 * Flagged for editorial review: standardized spelling to "The Samyukta Agama"
 * (previously mixed "Samyutta" and "Samyukta").
 */
const CLEAN_DESCRIPTIONS = {
  "the ekotara agama":
    "The Ekotara Agama is an early Buddhist collection preserved in the Chinese canon, presenting the Buddha’s teachings in a clear, step-by-step numerical order.",
  "the samyukta agama":
    "The Samyukta Agama is one of the main collections of the early canon, gathering short discourses by theme to illuminate core truths of mindfulness and liberation.",
  "the samyutta agama":
    "The Samyukta Agama is one of the main collections of the early canon, gathering short discourses by theme to illuminate core truths of mindfulness and liberation.",
};

const getCleanDescription = (name, fallbackDesc) => {
  const key = (name || "").trim().toLowerCase();
  if (CLEAN_DESCRIPTIONS[key]) return CLEAN_DESCRIPTIONS[key];
  if (!fallbackDesc) {
    return "Authentic ancient scriptures translated with care and clarity for daily contemplation.";
  }
  return fallbackDesc.replace(/\.\.\.$/, ".");
};

const CompleteLibrarySection = ({ lessons = [], lessonsLoading = false }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [tilt, setTilt] = useState({ idx: null, rx: 0, ry: 0, sx: 50, sy: 50 });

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
    return () => {
      motionQuery.removeEventListener("change", updatePrefs);
      touchQuery.removeEventListener("change", updatePrefs);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBookMouseMove = (idx, e) => {
    if (reducedMotion || isTouchDevice) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      idx,
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      sx: px * 100,
      sy: py * 100,
    });
  };

  const handleBookMouseLeave = () => {
    setTilt({ idx: null, rx: 0, ry: 0, sx: 50, sy: 50 });
  };

  return (
    <section
      ref={sectionRef}
      className="library-viewport-fit relative overflow-hidden bg-cream lg:flex lg:flex-col py-[clamp(16px,3vh,36px)] px-5 sm:px-8 border-t border-black/[0.06]"
      style={{
        background:
          "radial-gradient(50% 50% at 50% 60%, rgba(247, 224, 214, 0.28) 0%, rgba(250, 248, 243, 0) 70%), #FAF8F3",
      }}
    >
      {/* Subtle 3% paper-grain overlay */}
      <div
        aria-hidden="true"
        className="hero-grain-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto lg:flex-1 lg:min-h-0 flex flex-col justify-center gap-[clamp(12px,2.2vh,28px)]">
        {/* Header Block */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-terracotta mb-1.5">
              Complete Library
            </p>
            <h2 className="font-serif text-[clamp(2rem,min(3.6vw,6vh),3.25rem)] font-normal text-ink leading-[1.08] tracking-[-0.01em]">
              All Sacred <span className="italic text-terracotta">Sutras</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[0.95rem] text-[#68645C] leading-relaxed max-w-[60ch]">
            Select any volume below to browse its chapters, read side-by-side
            translations, or download study PDFs.
          </p>
        </div>

        {/* Books Grid */}
        {lessonsLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(16px,2vw,28px)]">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-[28px] p-[clamp(20px,2.2vw,36px)] border border-black/[0.08] flex flex-col sm:flex-row gap-6 animate-pulse"
              >
                <div className="w-[55%] sm:w-[38%] mx-auto sm:mx-0 aspect-[2/3] bg-alabaster rounded-xl shrink-0" />
                <div className="flex-1 space-y-3 py-4">
                  <div className="h-6 w-3/4 bg-alabaster rounded" />
                  <div className="h-4 w-1/2 bg-alabaster rounded" />
                  <div className="h-16 w-full bg-alabaster rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : lessons.length === 0 ? (
          <div className="text-center text-muted bg-white border border-black/[0.08] rounded-[28px] py-16">
            <p className="text-base font-medium">No texts available yet.</p>
            <p className="text-sm mt-1">Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(16px,2vw,28px)] items-stretch">
            {lessons.map(
              ({ id, name, imageUrl, description, author, chapterCount = 0 }, idx) => {
                const bookAuthor =
                  author || "Datuk Dr Lim Siow Jin (Acharya Nagajiva)";
                const cleanDesc = getCleanDescription(name, description);
                const isTilted = tilt.idx === idx;

                return (
                  <Link
                    key={id || idx}
                    to={`/chapters/${id}`}
                    onMouseMove={(e) => handleBookMouseMove(idx, e)}
                    onMouseLeave={handleBookMouseLeave}
                    style={{
                      transitionDelay: inView ? `${idx * 120}ms` : "0ms",
                    }}
                    className={`group relative bg-white rounded-[28px] p-[clamp(20px,2.2vw,36px)] border border-black/[0.08] flex flex-col sm:flex-row items-center gap-6 sm:gap-8 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-4 focus-visible:ring-offset-cream ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                      }`}
                  >
                    {/* Left: Real CSS 3D Book (~38% width on desktop, 55% on mobile) */}
                    <div className="w-[55%] sm:w-[38%] shrink-0 flex flex-col items-center justify-center">
                      <div
                        className={`book-3d-scene relative w-full max-w-[240px] ${!reducedMotion ? "book-idle-float" : ""
                          }`}
                        style={{
                          animationDelay: idx % 2 === 1 ? "-3.5s" : "0s",
                        }}
                      >
                        <div
                          className="book-3d-object relative mx-auto h-[clamp(220px,36vh,360px)] aspect-[2/3]"
                          style={
                            isTilted && !reducedMotion && !isTouchDevice
                              ? {
                                transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg) translateY(-8px)`,
                              }
                              : undefined
                          }
                        >
                          {/* Back Cover */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-r-lg rounded-l-sm bg-[#2A1F1A]"
                            style={{ transform: "translateZ(-12px)" }}
                          />

                          {/* Page Block (stacked warm-cream paper edges) */}
                          <div
                            aria-hidden="true"
                            className="book-3d-pages absolute top-1.5 bottom-1.5 right-0 w-6 rounded-r-sm border-y border-black/10"
                            style={{
                              transform: "rotateY(90deg) translateZ(12px)",
                              transformOrigin: "right center",
                            }}
                          />

                          {/* First Page (revealed with faint warm glow when cover opens 25deg) */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-1 rounded-r-md bg-[#FAF6EE] border border-black/5 shadow-inner flex items-center justify-center p-4"
                            style={{ transform: "translateZ(-2px)" }}
                          >
                            <div className="w-full h-full border border-warmGold/30 rounded-sm bg-gradient-to-br from-white via-[#FAF6EE] to-marigold/20" />
                          </div>

                          {/* Front Cover (opens ~25deg on hover/focus-visible) */}
                          <div className="book-3d-cover relative w-full h-full rounded-r-lg rounded-l-sm overflow-hidden border border-black/10 bg-alabaster">
                            <BookCover
                              imageUrl={imageUrl}
                              title={name}
                              author={bookAuthor}
                            />
                            {/* Moving light sheen across cover on mouse tilt */}
                            {isTilted && !reducedMotion && !isTouchDevice && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0"
                                style={{
                                  background: `radial-gradient(220px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.22), transparent 65%)`,
                                }}
                              />
                            )}
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Right: Text & Single Primary Action */}
                    <div className="flex-1 flex flex-col justify-center text-center sm:text-left min-w-0">
                      {/* Chapter Count Chip (shown ONCE) */}
                      <div className="mb-3 flex justify-center sm:justify-start">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-black/[0.1] text-[11px] font-medium text-muted">
                          <BookOpen className="w-3 h-3 text-terracotta" />
                          {chapterCount} {chapterCount === 1 ? "chapter" : "chapters"}
                        </span>
                      </div>

                      <h3 className="font-serif text-[clamp(1.35rem,2.6vh,1.75rem)] font-normal text-ink leading-[1.2] mb-1.5 group-hover:text-terracotta transition-colors">
                        {name}
                      </h3>

                      <p className="font-serif italic text-sm text-terracotta mb-3">
                        By {bookAuthor}
                      </p>

                      <p className="text-[clamp(0.85rem,1.7vh,1rem)] text-[#68645C] leading-[1.6] line-clamp-2">
                        {cleanDesc}
                      </p>

                      {/* Single Labeled Control */}
                      <div className="mt-5 pt-4 border-t border-black/[0.08] flex justify-center sm:justify-start">
                        <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-terracotta transition-colors whitespace-nowrap">
                          <span className="relative">
                            Read Book
                            <span
                              aria-hidden="true"
                              className="absolute left-0 -bottom-0.5 h-[1.5px] w-full bg-terracotta origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                            />
                          </span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CompleteLibrarySection;

