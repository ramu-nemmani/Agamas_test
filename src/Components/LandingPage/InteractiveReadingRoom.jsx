import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Maximize2,
  PanelLeft,
  Search,
  Share2,
} from "lucide-react";
import "./InteractiveReadingRoom.css";

const FONT_SIZES = [16, 18, 20, 22];

// Note: Classical Chinese (zh) strings below are short placeholders flagged for
// review by the translation team. Do not treat as final canonical translations.
const CHAPTERS = [
  {
    num: "01",
    title: "Awareness of Breathing",
    pali: "Anapanasati",
    label: "MINDFUL PRESENCE · CHAPTER 3",
    fullTitle: "Awareness of Breathing (Anapanasati)",
    verses: [
      {
        num: "3.1",
        en: "Breathing in long, one knows: ‘I breathe in long.’ Breathing out long, one knows: ‘I breathe out long.’",
        // TODO: Translation team review
        zh: "［中文譯文待審校］長息入時，如實了知：我今長息入。",
      },
      {
        num: "3.2",
        en: "Training oneself: ‘Sensitive to the whole body, I will breathe in; sensitive to the whole body, I will breathe out.’ Thus stillness settles naturally.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］覺知全身而入息，覺知全身而出息，身心漸入寂靜。",
      },
    ],
    note: "Mindful breathing is not about forcing the breath to be deep or slow. It is simply noticing each inhale and exhale as it happens, giving the mind a quiet anchor.",
  },
  {
    num: "02",
    title: "Good Friendship",
    pali: "Kalyana-mitta",
    label: "COMMUNITY & PATH · CHAPTER 5",
    fullTitle: "Good Friendship (Kalyana-mitta)",
    verses: [
      {
        num: "5.1",
        en: "Admirable friendship, admirable companionship, admirable camaraderie—this is not merely half of the contemplative life; it is the whole of the contemplative life.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］善知識、善伴侶者，非唯梵行之半，實乃全體梵行。",
      },
      {
        num: "5.2",
        en: "When one associates with those who are calm, honest, and generous, clarity and steadiness grow without strain.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］親近寂靜、正直、惠施之人，清淨與安定自然增長。",
      },
    ],
    note: "We are shaped by the company we keep. Good friends remind us of our best intentions when we forget them.",
  },
  {
    num: "03",
    title: "The Five Precepts",
    pali: "Pancasila",
    label: "ETHICAL LIVING · CHAPTER 7",
    fullTitle: "The Five Precepts (Pancasila)",
    verses: [
      {
        num: "7.1",
        en: "I undertake the training rule to abstain from taking life, cultivating instead kindness and protection toward all living beings.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］我受持不殺生學處，於一切眾生修習慈心與護念。",
      },
      {
        num: "7.2",
        en: "I undertake the training rule to abstain from taking what is not given, practicing contentment, honesty, and generosity in daily life.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］我受持不與取學處，於日常中修習知足、正直與布施。",
      },
    ],
    note: "The Five Precepts are not rigid commandments—they are voluntary trainings in non-harming that free the mind from regret and anxiety.",
  },
  {
    num: "04",
    title: "Generosity & Letting Go",
    pali: "Dana",
    label: "OPEN-HEARTEDNESS · CHAPTER 9",
    fullTitle: "Generosity & Letting Go (Dana)",
    verses: [
      {
        num: "9.1",
        en: "If beings knew, as I know, the fruit of sharing and giving, they would not eat without first sharing with others.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］若諸眾生如我所知布施之果報，終不獨食而不與人共。",
      },
      {
        num: "9.2",
        en: "Even a small offering given with a clear, ungrudging heart brings lasting ease to both giver and receiver.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］雖微少之施，若以清淨無慳之心行之，施者受者俱得安樂。",
      },
    ],
    note: "Generosity loosens the habit of clinging. Giving—whether time, attention, or material help—immediately softens the sense of separation.",
  },
  {
    num: "05",
    title: "Right View",
    pali: "Samma-ditthi",
    label: "CLEAR SEEING · CHAPTER 12",
    fullTitle: "Right View (Samma-ditthi)",
    verses: [
      {
        num: "12.1",
        en: "What is Right View? Understanding suffering, its arising, its cessation, and the practical path that leads to its stillness.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］何謂正見？謂如實知苦、苦集、苦滅及趣向寂靜之道。",
      },
      {
        num: "12.2",
        en: "Seeing causes and conditions clearly, one neither clings blindly nor turns away in aversion.",
        // TODO: Translation team review
        zh: "［中文譯文待審校］如實見諸因緣生滅，則不盲目執取，亦不生瞋恚厭離。",
      },
    ],
    note: "Right View is not a set of beliefs to memorize; it is a way of looking closely at cause and effect in our own experience.",
  },
];

const InteractiveReadingRoom = () => {
  const sectionRef = useRef(null);
  const tocRefs = useRef([]);

  const [inView, setInView] = useState(false);
  const [activeIdx, setActiveIdx] = useState(2); // Chapter 3 (The Five Precepts) active by default
  const [viewMode, setViewMode] = useState("dual"); // "english" | "dual"
  const [fontSizePx, setFontSizePx] = useState(16);
  const [showNote, setShowNote] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("language"); // "language" | "source"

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

  const activeChapter = CHAPTERS[activeIdx];
  const nextChapter = activeIdx < CHAPTERS.length - 1 ? CHAPTERS[activeIdx + 1] : null;

  const handleTocKeyDown = (e, idx) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % CHAPTERS.length;
      setActiveIdx(next);
      tocRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + CHAPTERS.length) % CHAPTERS.length;
      setActiveIdx(prev);
      tocRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      id="reading-room"
      ref={sectionRef}
      className="agamas-reading-room"
    >
      <div className="rr-container">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-5 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <p className="rr-kicker">
              Interactive Reading Room
            </p>
            <h2 className="rr-title">
              Read a chapter{" "}
              <span>right now.</span>
            </h2>
          </div>

          <p className="rr-intro">
            Switch between English and parallel classical Chinese, adjust the
            text size, or read a plain-English note, all in a calm,
            distraction-free reader.
          </p>
        </div>

        {/* Miniature Live Reading Room Card */}
        <div
          className={`rr-shell transition-[opacity,transform] duration-[600ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Main 2-Column Reader Grid (TOC ~30%, Reader ~70%) */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
            {/* Left TOC Sidebar */}
            {sidebarOpen && (
              <aside className="rr-sidebar lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r flex flex-col min-h-0">
                {/* TOC Header */}
                <div className="rr-sidebar-head px-4 py-3 border-b flex items-center gap-2.5 shrink-0">
                  <span
                    aria-hidden="true"
                    className="p-1 -ml-1 rounded-md text-[#41494b]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                  <span className="rr-sans text-xs text-[#63001e] pb-0.5 border-b-2 border-[#63001e]">
                    Table of Contents
                  </span>
                </div>

                {/* Book / Series Row */}
                <div className="px-4 py-2.5 border-b border-[#e4d5ca] flex items-center justify-between text-[11px] text-[#705054] shrink-0">
                  <span className="rr-sans truncate">
                    The Agamas · Core Chapters
                  </span>
                  <span className="rr-sans text-[10px] uppercase tracking-wider text-[#63001e] bg-[#f7dee3] px-2.5 py-0.5 rounded-full">
                    5 Texts
                  </span>
                </div>

                {/* Chapter List (Horizontal scroll-snap on mobile, vertical list on desktop) */}
                <div
                  role="listbox"
                  aria-label="Scripture Chapters"
                  className="flex lg:flex-col gap-1.5 lg:gap-0.5 p-2.5 lg:p-2 overflow-x-auto lg:overflow-y-auto no-scrollbar snap-x snap-mandatory"
                >
                  {CHAPTERS.map((chap, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={chap.num}
                        ref={(el) => (tocRefs.current[idx] = el)}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => {
                          setActiveIdx(idx);
                          setShowNote(false);
                        }}
                        onKeyDown={(e) => handleTocKeyDown(e, idx)}
                        className={`rr-toc-item shrink-0 lg:shrink snap-start text-left px-3 py-2.5 flex items-baseline gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] ${
                          isActive ? "is-active" : ""
                        }`}
                      >
                        <span className="rr-sans text-[13px] shrink-0">
                          {chap.num}.
                        </span>
                        <div className="min-w-0">
                          <p className="rr-serif text-[17px] leading-snug truncate">
                            {chap.title}
                          </p>
                          <p className="rr-toc-sub rr-sans text-[12px] text-[#705054] truncate">
                            {chap.pali}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>
            )}

            {/* Right Reading Pane */}
            <div
              className={`${
                sidebarOpen ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"
              } bg-[#fffdf9] flex flex-col min-h-0`}
            >
              {/* Slim Top Toolbar (matches real Reading Room) */}
              <div className="rr-toolbar px-3 sm:px-6 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 shrink-0">
                {/* Left: Sidebar Toggle + Text Tabs */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    aria-label={sidebarOpen ? "Hide Table of Contents" : "Show Table of Contents"}
                    className="hidden lg:inline-flex p-1.5 rounded-md text-[#63001e] hover:bg-[#f2d5dc] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e]"
                  >
                    <PanelLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 sm:gap-4 text-xs sm:border-l sm:border-[#e4d5ca] sm:pl-3">
                    <span className="hidden sm:inline rr-sans pb-0.5 text-[#705054] select-none">
                      Front
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab("language")}
                      className={`rr-sans px-2 py-1 rounded-[9px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] ${
                        activeTab === "language"
                          ? "bg-[#f7dee3] text-[#63001e]"
                          : "text-[#63001e] hover:bg-[#f2d5dc]"
                      }`}
                    >
                      Language
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("source")}
                      className={`rr-sans px-2 py-1 rounded-[9px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] ${
                        activeTab === "source"
                          ? "bg-[#f7dee3] text-[#63001e]"
                          : "text-[#63001e] hover:bg-[#f2d5dc]"
                      }`}
                    >
                      Source
                    </button>
                  </div>
                </div>

                {/* Right: View Mode Toggle + Font Size + Utility Icons */}
                <div className="flex items-center gap-1.5 sm:gap-3 ml-auto">
                  {/* View Mode Tablist */}
                  <div
                    role="tablist"
                    aria-label="Reading View Mode"
                    className="inline-flex items-center rounded-full border border-[#d8c4bd] p-0.5 bg-[#fffdf9] text-[11px]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "english"}
                      onClick={() => setViewMode("english")}
                      className={`hidden sm:inline-flex rr-sans px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] ${
                        viewMode === "english"
                          ? "bg-[#f7dee3] text-[#63001e]"
                          : "text-[#63001e] hover:bg-[#f2d5dc]"
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "dual"}
                      onClick={() =>
                        setViewMode((prev) => (prev === "dual" ? "english" : "dual"))
                      }
                      className={`rr-sans inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] ${
                        viewMode === "dual"
                          ? "bg-[#f7dee3] text-[#63001e]"
                          : "text-[#63001e] hover:bg-[#f2d5dc]"
                      }`}
                    >
                      {viewMode === "dual" ? "View: Dual" : "English"}
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </button>
                  </div>

                  {/* Font Size Dropdown (16, 18, 20, 22) */}
                  <div className="relative inline-flex items-center">
                    <select
                      aria-label="Reading font size"
                      value={fontSizePx}
                      onChange={(e) => setFontSizePx(Number(e.target.value))}
                      className="rr-sans appearance-none bg-[#fffdf9] border border-[#d8c4bd] hover:border-[#63001e]/50 rounded-full pl-3 pr-7 py-1 text-[11px] text-[#2a0d10] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] transition-colors"
                    >
                      {FONT_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {size}px
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3 h-3 text-[#705054] pointer-events-none absolute right-2.5" />
                  </div>

                  {/* Utility Icons (visual preview only) */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center gap-1 border-l border-[#e4d5ca] pl-2.5 text-[#63001e]"
                  >
                    <span className="p-1.5 rounded-md">
                      <Search className="w-3.5 h-3.5" />
                    </span>
                    <span className="p-1.5 rounded-md">
                      <Share2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="p-1.5 rounded-md">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Scrollable Reading Area */}
              <div
                aria-live="polite"
                className="relative flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 py-4 sm:py-5"
              >
                <div
                  key={activeChapter.num}
                  className="max-w-4xl mx-auto hero-reveal"
                  style={{ animationDuration: "350ms" }}
                >
                  {/* Chapter Label & Centered Serif Title */}
                  <div className="text-center mb-4 sm:mb-5">
                    <p className="rr-kicker mb-1.5">
                      {activeChapter.label}
                    </p>
                    <h3 className="rr-serif text-xl sm:text-[26px] text-[#63001e]">
                      {activeChapter.fullTitle}
                    </h3>
                  </div>

                  {/* Dual Mode Language Selector Pills */}
                  {activeTab === "language" && viewMode === "dual" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-2.5 border-b border-[#ded6cf]/70">
                      <div className="flex items-center">
                        <span className="rr-sans inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#ded6cf] text-[11px] text-[#41494b]">
                          Language 1: English
                        </span>
                      </div>
                      <div className="hidden md:flex items-center">
                        <span className="rr-sans inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#ded6cf] text-[11px] text-[#41494b]">
                          Language 2: Chinese
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Verses */}
                  {activeTab === "source" ? (
                    <div
                      className="max-w-[62ch] mx-auto space-y-4 transition-[font-size] duration-200"
                      style={{ fontSize: `${fontSizePx}px` }}
                    >
                      <span className="rr-sans inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#ded6cf] text-[11px] text-[#41494b] mb-1">
                        Source: Chinese
                      </span>
                      {activeChapter.verses.map((v) => (
                        <p
                          key={v.num}
                          className="font-zh text-[#142b36]/90 leading-[1.85]"
                        >
                          <span className="rr-sans text-xs text-[#934025] mr-2 align-baseline">
                            {v.num}
                          </span>
                          {v.zh}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div
                      className={`transition-[font-size] duration-200 ${
                        viewMode === "dual"
                          ? "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 md:divide-x md:divide-[#ded6cf]/80"
                          : "max-w-[62ch] mx-auto"
                      }`}
                      style={{ fontSize: `${fontSizePx}px` }}
                    >
                      {/* English Column */}
                      <div className="space-y-4">
                        {activeChapter.verses.map((v) => (
                          <p
                            key={v.num}
                            className="rr-serif text-[#142b36] leading-[1.8]"
                          >
                            <span className="rr-sans text-xs text-[#934025] mr-2 align-baseline">
                              {v.num}
                            </span>
                            {v.en}
                          </p>
                        ))}
                      </div>

                      {/* Chinese Column (Dual Mode) */}
                      {viewMode === "dual" && (
                        <div className="space-y-4 md:pl-8 pt-4 md:pt-0 border-t md:border-t-0 border-[#ded6cf]/80">
                          <span className="rr-sans md:hidden inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#ded6cf] text-[11px] text-[#41494b] mb-1">
                            Language 2: Chinese
                          </span>
                          {activeChapter.verses.map((v) => (
                            <p
                              key={v.num}
                              className="font-zh text-[#142b36]/90 leading-[1.85]"
                            >
                              <span className="rr-sans text-xs text-[#934025] mr-2 align-baseline">
                                {v.num}
                              </span>
                              {v.zh}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                </div>

                {/* Faint bottom scroll fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none sticky bottom-0 inset-x-0 h-6 bg-gradient-to-t from-white to-transparent"
                />
              </div>

              {/* Reader Footer */}
              <div className="px-4 sm:px-6 py-3 border-t border-[#e4d5ca] bg-[#fffdf9] flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx((i) => Math.max(0, i - 1));
                    setShowNote(false);
                  }}
                  disabled={activeIdx === 0}
                  className="rr-btn-secondary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                <span className="rr-sans text-[11px] uppercase tracking-[0.14em] text-[#705054]">
                  Chapter {activeIdx + 1} of {CHAPTERS.length}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx((i) => Math.min(CHAPTERS.length - 1, i + 1));
                    setShowNote(false);
                  }}
                  disabled={!nextChapter}
                  className="rr-btn-primary inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 text-xs disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] focus-visible:ring-offset-2"
                >
                  {nextChapter ? (
                    <>
                      <span>Next</span>
                      <span className="hidden sm:inline">: {nextChapter.title}</span>
                    </>
                  ) : (
                    "End of Preview"
                  )}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveReadingRoom;
