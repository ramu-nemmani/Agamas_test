import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, Users } from "lucide-react";
import bentoLearnImg from "../assets/bento-learn.jpg";
import bentoGainImg from "../assets/bento-gain.jpg";
import bentoForImg from "../assets/bento-for.jpg";
import { scrollToSectionById } from "../utils/scrollToSection";

const CARDS = [
  {
    id: "learn",
    eyebrow: "01 · WHAT YOU’LL LEARN",
    title: "Timeless foundations in plain language",
    description:
      "Explore awareness, mindful breathing, good conduct, generosity, and the Five Precepts—explained clearly without dense academic jargon.",
    tags: ["Awareness", "Breathing", "Five Precepts"],
    image: bentoLearnImg,
    imageAlt: "Warm sunlit pages of a classical book",
    Icon: BookOpen,
    bgColor: "#B6481E",
    focusRingClass: "focus-visible:ring-[#E89B7D]",
    to: "/lessons",
  },
  {
    id: "gain",
    eyebrow: "02 · WHAT YOU’LL GAIN",
    title: "A calmer mind & grounded perspective",
    description:
      "Move beyond theory into daily clarity. Each chapter offers practical reflection you can actually apply to work, relationships, and inner peace.",
    tags: ["Daily Clarity", "Inner Calm", "Practical Wisdom"],
    image: bentoGainImg,
    imageAlt: "Calm nature and morning sunlight for reflection",
    Icon: Sparkles,
    bgColor: "#133A2E",
    focusRingClass: "focus-visible:ring-[#7AA896]",
    scrollTarget: "reading-room",
  },
  {
    id: "for",
    eyebrow: "03 · WHO IT’S FOR",
    title: "Open to every curious mind",
    description:
      "Designed equally for complete beginners, daily contemplative readers, philosophy students, and academic researchers comparing classical texts.",
    tags: ["Beginners", "Daily Readers", "Researchers"],
    image: bentoForImg,
    imageAlt: "Quiet desk with journal and books for study",
    Icon: Users,
    bgColor: "#162038",
    focusRingClass: "focus-visible:ring-[#8FA2CC]",
    to: "/teachers",
  },
];

const WhereToBeginSection = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Scroll-into-view trigger for header and 80ms-staggered cards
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardClick = (card) => {
    if (card.scrollTarget) {
      scrollToSectionById(card.scrollTarget);
    } else if (card.to) {
      navigate(card.to);
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const width = el.offsetWidth * 0.84;
    if (width > 0) {
      setActiveSlide(Math.min(CARDS.length - 1, Math.round(el.scrollLeft / width)));
    }
  };

  return (
    <section
      id="start-here"
      ref={sectionRef}
      className="wtb-viewport-fit relative bg-cream lg:flex lg:flex-col pt-[clamp(24px,4vh,48px)] pb-[clamp(24px,3.5vh,40px)] px-5 sm:px-8 scroll-mt-16"
    >
      <div className="w-full max-w-7xl mx-auto lg:flex-1 lg:min-h-0 flex flex-col gap-[clamp(44px,6.5vh,72px)]">
        {/* Header Row */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta mb-1.5">
              Where to Begin
            </p>
            <h2 className="font-serif text-[clamp(2rem,min(3.8vw,6vh),3.5rem)] font-normal tracking-[-0.01em] text-ink leading-[1.08]">
              Ancient wisdom, made{" "}
              <span className="relative inline-block italic text-terracotta">
                immediately clear.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute left-0 -bottom-1 w-full h-2.5 text-terracotta/40 pointer-events-none"
                >
                  <path
                    d="M3 10.5C68 3.5 198 2.5 277 8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className={inView ? "hero-underline-draw" : "opacity-0"}
                  />
                </svg>
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[0.95rem] text-[#68645C] leading-relaxed max-w-[44ch] border-l-2 border-terracotta/40 pl-4">
            Whether you have five minutes over morning tea or hours for
            scholarly research, everything here is structured to welcome you in.
          </p>
        </div>

        {/* 3 Editorial Cards (Desktop/Tablet 3-col grid, Mobile horizontal scroll-snap) */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex md:grid md:grid-cols-3 lg:flex-1 lg:min-h-0 gap-[clamp(16px,1.6vw,24px)] overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 no-scrollbar"
        >
          {CARDS.map((card, idx) => {
            const Icon = card.Icon;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(card)}
                style={{
                  backgroundColor: card.bgColor,
                  transitionDelay: inView ? `${idx * 80}ms` : "0ms",
                }}
                className={`group relative text-left flex-shrink-0 w-[84vw] sm:w-[62vw] md:w-auto snap-center text-white rounded-[24px] p-[clamp(20px,2.2vw,32px)] flex flex-col overflow-hidden cursor-pointer lg:hover:-translate-y-1 transition-[opacity,transform] duration-[350ms] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                  card.focusRingClass
                } ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {/* Card Image (50% of card height) */}
                <div className="relative flex-1 min-h-[160px] rounded-[16px] overflow-hidden mb-4 bg-black/15">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    width={600}
                    height={360}
                    className="w-full h-full object-cover transition-transform duration-[600ms] ease-out lg:group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                  />
                </div>

                {/* Card Content (50% of card height) */}
                <div className="flex-1 min-h-0 flex flex-col">
                  {/* Number Pill */}
                  <span className="inline-flex items-center self-start gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-white/20 text-white/90 mb-2.5">
                    <Icon className="w-3 h-3 opacity-85" />
                    {card.eyebrow}
                  </span>

                  {/* Title */}
                  <h3 className="font-serif text-[clamp(1.15rem,2.2vh,1.5rem)] font-normal text-white leading-[1.22] mb-2">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[15px] text-white/85 leading-[1.6]">
                    {card.description}
                  </p>

                  {/* Bottom Tags + Arrow Circle */}
                  <div className="mt-auto pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center h-7 px-2.5 rounded-full border border-white/20 text-xs font-medium text-white/95"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center shrink-0 text-white transition-colors duration-300 lg:group-hover:bg-white/95 lg:group-hover:text-ink"
                    >
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 lg:group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Carousel Progress Dots */}
        <div className="flex md:hidden items-center justify-center gap-2 pt-1" aria-hidden="true">
          {CARDS.map((c, idx) => (
            <span
              key={c.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === idx ? "w-5 bg-terracotta" : "w-1.5 bg-hairline"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhereToBeginSection;
