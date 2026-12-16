import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { ArrowLeft, ArrowRight, BookOpen, Globe, Play, Plus, Quote, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { db, dbVideos } from "../firebase";
import SEO from "./SEO";
import { scrollToSectionById } from "../utils/scrollToSection";
import BookCover from "./common/BookCover";
import HeroSection from "./HeroSection";
import WhereToBeginSection from "./WhereToBeginSection";
import InteractiveReadingRoom from "./InteractiveReadingRoom";
import CompleteLibrarySection from "./CompleteLibrarySection";
import drLimImg from "../assets/dr_lim.webp";
import drRajeshImg from "../assets/dr_savera.webp";
import bgTrain from "../assets/bg_train.webp";
import heroImg from "../assets/herobg-new.webp";
import floralImg from "../assets/floral.webp";
import wisdomImg from "../assets/wisdom.webp";
import talk1Thumb from "../assets/talk1-thumb.jpg";
import talk2Thumb from "../assets/talk2-thumb.jpg";
import talk3Thumb from "../assets/talk3-thumb.jpg";
import journeyHeritageImg from "../assets/journey-heritage.jpg";
import journeyMindfulnessImg from "../assets/journey-mindfulness.jpg";
import journeyTranslationImg from "../assets/journey-translation.jpg";
import journeyModernStudyImg from "../assets/journey-modern-study.jpg";
import bentoLearnImg from "../assets/bento-learn.jpg";
import bentoGainImg from "../assets/bento-gain.jpg";
import bentoForImg from "../assets/bento-for.jpg";
import hero1Img from "../assets/hero-1.jpg";
import hero2Img from "../assets/hero-2.jpg";
import hero3Img from "../assets/hero-3.jpg";

const formatDuration = (duration) => {
  if (!duration) return "";
  const num = Number(duration);
  if (!Number.isNaN(num) && num >= 0) {
    const mins = Math.floor(num / 60);
    const secs = Math.floor(num % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }
  return String(duration);
};

const bentoDoors = [
  {
    eyebrow: "01 · REFUGE",
    title: "The Three Jewels",
    description:
      "Understand the foundational refuge in the Buddha, the Dharma, and the Sangha as taught in the early discourses.",
    to: "/three-jewels",
    bgClass: "bg-marigold",
    accentClass: "text-ink",
  },
  {
    eyebrow: "02 · ETHICS",
    title: "The Five Precepts",
    description:
      "Explore the five foundational ethical trainings for harmonious living, clarity of mind, and non-harming.",
    to: "/five-precepts",
    bgClass: "bg-mistSage",
    accentClass: "text-emeraldDeep",
  },
  {
    eyebrow: "03 · COMMUNITY",
    title: "Good Friends",
    description:
      "Discover the vital role of Kalyanamitta—spiritual friendship—in walking the path of awakening together.",
    to: "/good-friends",
    bgClass: "bg-blushClay",
    accentClass: "text-terracottaDark",
  },
];

const missionCards = [
  {
    num: "01",
    label: "VISION",
    title: "Timeless Wisdom, Universally Accessible",
    description:
      "To make the earliest recorded discourses of the Buddha freely readable in clear, faithful translations across languages and borders.",
    bgClass: "bg-marigold",
  },
  {
    num: "02",
    label: "MISSION",
    title: "Translation As It Is",
    description:
      "Preserving the original Classical Chinese Agamas alongside English and multilingual translations without sectarian distortion.",
    bgClass: "bg-mistSage",
  },
  {
    num: "03",
    label: "IMPORTANCE",
    title: "A Living Practice",
    description:
      "Bridging scholarly accuracy with daily contemplative study so seekers everywhere can apply the Dharma in modern life.",
    bgClass: "bg-blushClay",
  },
];

const testimonials = [
  {
    quote:
      "The Agamas website has completely transformed my morning reading routine. The translations are clear, respectful, and deeply resonant.",
    initial: "A",
    name: "Anjali P.",
    role: "Daily Reader",
  },
  {
    quote:
      "A treasure trove of ancient wisdom made accessible for the modern seeker. I find myself returning here whenever I need clarity and peace.",
    initial: "R",
    name: "Rohan K.",
    role: "Student of Philosophy",
  },
  {
    quote:
      "The careful organization of these sacred texts allows me to study chapter by chapter at my own pace. Truly a gift to the world.",
    initial: "M",
    name: "Meera S.",
    role: "Researcher",
  },
];

const faqs = [
  {
    q: "What is The Agamas website about?",
    a: "The Agamas website is a digital platform that shares Agama Buddhist scriptures and teachings in an organized format for reading, study, and reflection.",
  },
  {
    q: "Who can use this website?",
    a: "Students, researchers, Buddhist practitioners, meditation learners, and anyone interested in ancient spiritual wisdom can use this website.",
  },
  {
    q: "Are the teachings available in multiple languages?",
    a: "Yes. The website includes English and Chinese content for selected sutras.",
  },
  {
    q: "What type of teachings are available?",
    a: "The website includes teachings on mindfulness, generosity, morality, the Three Jewels, good friendship, right view, the Five Precepts, and other Dharma topics.",
  },
  {
    q: "Is this website useful for meditation practice?",
    a: "Yes. Many teachings on the website are related to mindfulness, breathing, tranquility, impermanence, and reflection, which can support meditation practice.",
  },
  {
    q: "Is the content arranged chapter-wise?",
    a: "Yes. The sutras are organized by chapters and sections, making it easier to browse and study.",
  },
  {
    q: "Can I use this website for research?",
    a: "Yes. The structured format can be useful for Buddhist studies, comparative reading, and personal research.",
  },
];

const interactiveChapters = [
  {
    title: "Awareness of Breathing",
    subtitle: "Anapanasati",
    source: "Mindful Practice · Chapter 3",
    note: "By simply noticing each inhale and exhale without forcing it, the mind naturally settles into calm presence.",
    verses: [
      {
        num: "3.1",
        en: "“Breathing in long, one knows: ‘I breathe in long.’ Breathing out long, one knows: ‘I breathe out long.’”",
        zh: "ã€Œå…¥æ¯é•·æ™‚ï¼Œå¦‚å¯¦çŸ¥å…¥æ¯é•·ï¼›å‡ºæ¯é•·æ™‚ï¼Œå¦‚å¯¦çŸ¥å‡ºæ¯é•·ã€‚ã€",
      },
      {
        num: "3.2",
        en: "“Training thus: ‘Experiencing the whole body, I shall breathe in; experiencing the whole body, I shall breathe out.’ Thus one calms bodily tension.”",
        zh: "ã€Œè¦ºçŸ¥ä¸€åˆ‡èº«å…¥æ¯ï¼Œè¦ºçŸ¥ä¸€åˆ‡èº«å‡ºæ¯ï¼Œå¦‚æ˜¯å­¸ã€‚ã€",
      },
    ],
  },
  {
    title: "Good Friendship",
    subtitle: "Kalyana-mitta",
    source: "Spiritual Community · Chapter 5",
    note: "Good spiritual friends are not just a helpful bonus—the Buddha taught that wise companionship is the whole foundation of the path.",
    verses: [
      {
        num: "5.1",
        en: "“Good friendship, good companionship, and good association—this is the entire noble life, not merely half of it.”",
        zh: "ã€Œå–„çŸ¥è­˜ã€å–„ä¼´é»¨ã€å–„éš¨å¾žè€…ï¼Œæ­¤å‰‡æ˜¯å…¨æ¢µè¡Œï¼Œéžå”¯åŠä¹Ÿã€‚ã€",
      },
      {
        num: "5.2",
        en: "“Relying on a wise friend, one cultivates clarity, ethical conduct, and freedom from needless suffering.”",
        zh: "ã€Œä¾å–„çŸ¥è­˜æ•…ï¼Œèƒ½ä¿®ç¿’æ˜Žæ·¨ã€æˆ’è¡Œï¼Œå¾—é›¢è«¸è‹¦ã€‚ã€",
      },
    ],
  },
  {
    title: "The Five Precepts",
    subtitle: "Pancasila",
    source: "Ethical Living · Chapter 7",
    note: "Rather than rigid rules, the Five Precepts are practical commitments to live harmlessly—building trust, safety, and a clear conscience in everyday life.",
    verses: [
      {
        num: "7.1",
        en: "“A person of integrity refrains from harming living beings, from taking what is not freely given, from misconduct that wounds trust, from false or divisive speech, and from intoxicants that cloud clear judgment.”",
        zh: "ã€Œå–„ç”·å­ä¸æ®ºç”Ÿã€ä¸å·ç›œã€ä¸é‚ªæ·«ã€ä¸å¦„èªžã€ä¸é£²é…’ã€‚ã€",
      },
      {
        num: "7.2",
        en: "“By upholding these five trainings, one offers the gift of fearlessness to countless beings—and in return, enjoys a heart free from remorse.”",
        zh: "ã€ŒæŒæ­¤äº”æˆ’è€…ï¼Œæ–½ç„¡é‡çœ¾ç”Ÿç„¡ç•ï¼Œäº¦è‡ªå¾—å¿ƒç„¡æ‚”æ¨ã€‚ã€",
      },
    ],
  },
  {
    title: "Generosity & Letting Go",
    subtitle: "Dana",
    source: "Open-Heartedness · Chapter 9",
    note: "Generosity loosens the grip of clinging. Even a small act of kindness given with a clear heart brings immediate lightness.",
    verses: [
      {
        num: "9.1",
        en: "“If beings knew, as I know, the fruit of sharing and giving, they would not eat without first sharing even their final morsel.”",
        zh: "ã€Œè‹¥è«¸çœ¾ç”Ÿå¦‚æˆ‘æ‰€çŸ¥å¸ƒæ–½ä¹‹æžœå ±ï¼Œçµ‚ä¸ç¨é£Ÿè€Œä¸æƒ æ–½ã€‚ã€",
      },
      {
        num: "9.2",
        en: "“A generous heart is free from the stain of stinginess, open-handed, delighting in giving and sharing.”",
        zh: "ã€Œé›¢æ…³è²ªåž¢ï¼Œå¸¸æ¨‚æƒ æ–½ï¼Œå¿ƒç„¡åæƒœã€‚ã€",
      },
    ],
  },
  {
    title: "Right View",
    subtitle: "Samma-ditthi",
    source: "Clear Seeing · Chapter 11",
    note: "Right View means seeing actions and their consequences clearly, without illusion—recognizing that peace is cultivated from within.",
    verses: [
      {
        num: "11.1",
        en: "“Understanding what is unwholesome and its root, and what is wholesome and its root—this is called Right View.”",
        zh: "ã€Œå¦‚å¯¦çŸ¥ä¸å–„åŠä¸å–„æ ¹ï¼Œå¦‚å¯¦çŸ¥å–„åŠå–„æ ¹ï¼Œæ˜¯åæ­£è¦‹ã€‚ã€",
      },
      {
        num: "11.2",
        en: "“When Right View leads the way, intention, speech, and action naturally align with wisdom and compassion.”",
        zh: "ã€Œæ­£è¦‹ç‚ºé¦–ï¼Œå‰‡æ­£æ€æƒŸã€æ­£èªžã€æ­£æ¥­çš†éš¨é †è€Œç”Ÿã€‚ã€",
      },
    ],
  },
];

let handledInitialReload = false;

export default function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [lessons, setLessons] = useState([]);
  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [talks, setTalks] = useState([]);
  const [talksLoading, setTalksLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeChapterIdx, setActiveChapterIdx] = useState(2);
  const [readerLang, setReaderLang] = useState("en");
  const [readerTheme, setReaderTheme] = useState("paper");
  const [showPlainNote, setShowPlainNote] = useState(false);
  const [readerFontScale, setReaderFontScale] = useState(1);

  const currentChapter = interactiveChapters[activeChapterIdx];
  const nextChapter =
    interactiveChapters[(activeChapterIdx + 1) % interactiveChapters.length];

  useEffect(() => {
    let isMounted = true;

    async function fetchLessons() {
      try {
        setLessonsLoading(true);
        const q = query(collection(db, "lessons"), orderBy("position"));
        const snapshot = await getDocs(q);
        const initialLessons = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
          chapterCount: 0,
        }));

        if (isMounted) {
          setLessons(initialLessons);
          setLessonsLoading(false);
        }

        const counts = await Promise.all(
          snapshot.docs.map(async (docSnap) => {
            try {
              const data = docSnap.data();
              const chaptersQuery = query(
                collection(db, "chapters"),
                where("lessonId", "==", docSnap.id)
              );
              const chaptersSnap = await getDocs(chaptersQuery);
              let count = chaptersSnap.docs.filter((d) => {
                const name = (d.data().name || "").toLowerCase();
                return (
                  !name.includes("preface") &&
                  !name.includes("introduction") &&
                  !name.includes("intro")
                );
              }).length;

              if (data.name === "The Ekotara Agama" && chaptersSnap.size === 53) {
                count = 52;
              }
              return { id: docSnap.id, chapterCount: count };
            } catch {
              return { id: docSnap.id, chapterCount: 0 };
            }
          })
        );

        if (isMounted) {
          const countsMap = {};
          counts.forEach((c) => {
            countsMap[c.id] = c.chapterCount;
          });
          setLessons((prev) =>
            prev.map((l) => ({
              ...l,
              chapterCount: countsMap[l.id] ?? l.chapterCount,
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching lessons:", error);
        if (isMounted) setLessonsLoading(false);
      }
    }

    async function fetchVideos() {
      try {
        setTalksLoading(true);
        const snapshot = await getDocs(
          query(
            collection(dbVideos, "videos"),
            where("seasonId", "==", "KqFUsBbdmHCcXuLIdiid"),
            orderBy("position", "desc"),
            limit(3)
          )
        );
        if (isMounted) {
          setTalks(
            snapshot.docs.map((docSnap) => ({
              id: docSnap.id,
              ...docSnap.data(),
            }))
          );
          setTalksLoading(false);
        }
      } catch (error) {
        console.error("Error fetching videos:", error);
        if (isMounted) setTalksLoading(false);
      }
    }

    fetchLessons();
    fetchVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  const lastScrolledHashRef = useRef("");

  useEffect(() => {
    if (!handledInitialReload) {
      handledInitialReload = true;
      const navEntry = performance.getEntriesByType?.("navigation")?.[0];
      if (navEntry?.type === "reload") {
        if (location.hash) {
          window.history.replaceState(null, "", location.pathname);
        }
        window.scrollTo(0, 0);
        lastScrolledHashRef.current = "";
        return;
      }
    }

    if (!location.hash) {
      lastScrolledHashRef.current = "";
      return;
    }
    const id = location.hash.replace("#", "");
    if (lastScrolledHashRef.current === id) return;
    lastScrolledHashRef.current = id;

    const frame = requestAnimationFrame(() => {
      scrollToSectionById(id, "smooth");
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  const scrollToSection = (id) => {
    scrollToSectionById(id);
  };

  return (
    <div className="bg-cream text-ink font-sans antialiased">
      <SEO
        title="The Agamas — A Translation As It Is | Digital Scripture Library"
        description="Explore the timeless wisdom of the Agamas, sacred early Buddhist discourses, philosophy, and spiritual knowledge."
      />

      {/* 1. EDITORIAL HERO SECTION */}
      <HeroSection onOpenReadingRoom={() => scrollToSection("reading-room")} />

      {/* 2. START HERE: 3 COLOR-BLOCKED BENTO CARDS */}
      <WhereToBeginSection />

      {/* 3. INTERACTIVE READING ROOM */}
      <InteractiveReadingRoom />

      {/* LIBRARY SHELF */}
      <CompleteLibrarySection lessons={lessons} lessonsLoading={lessonsLoading} />

      {/* 4. EMERALD DEEP VISUAL STORY BAND */}
      <section className="bg-emeraldDeep text-cream py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-warmGold mb-4">
              Every Journey is Unique
            </p>
            <blockquote className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15] text-white">
              &ldquo;Wisdom is not meant to remain locked inside dusty archives. It
              belongs in the quiet moments of ordinary life.&rdquo;
            </blockquote>
          </div>

          {/* 4-Photo Horizontal Visual Story Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                img: journeyHeritageImg,
                badge: "01",
                num: "Heritage",
                text: "Preserving centuries-old discourses with scholarly care.",
              },
              {
                img: journeyMindfulnessImg,
                badge: "02",
                num: "Mindfulness",
                text: "Simple, steady practices for breath and awareness.",
              },
              {
                img: journeyTranslationImg,
                badge: "03",
                num: "Translation",
                text: "Classical Chinese rendered faithfully into living English.",
              },
              {
                img: journeyModernStudyImg,
                badge: "04",
                num: "Modern Study",
                text: "Built for peaceful reading on any phone, tablet, or desk.",
                imgClass: "object-[70%_center]",
              },
            ].map((item, idx) => (
              <motion.figure
                key={item.num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl bg-white/[0.04] border border-white/10 p-2.5 hover:border-warmGold/40 hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-black/20 mb-4">
                  <img
                    src={item.img}
                    alt={`${item.badge} · ${item.num}`}
                    className={`w-full h-full object-cover ${item.imgClass || "object-center"} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emeraldDeep/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-widest bg-black/45 backdrop-blur-md text-warmGold border border-white/15">
                    {item.badge}
                  </span>
                </div>
                <figcaption className="px-1.5 pb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-warmGold block mb-1.5">
                    {item.badge} · {item.num}
                  </span>
                  <p className="text-sm text-cream/85 leading-relaxed">{item.text}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VISION, MISSION & IMPORTANCE */}
      <section id="mission" className="py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16 bg-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5">
              Sunyatee International Foundation
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ink leading-[1.12]">
              Why we built this library—and why it stays free.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 01 VISION (Warm Marigold) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-marigold rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-warmGold/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-white/70 text-terracotta border border-warmGold/40">
                    01 · Vision
                  </span>
                  <Sparkles className="w-5 h-5 text-terracotta/70 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4 leading-snug">
                  Agama wisdom within reach of every sincere reader.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  We envision a world where classical contemplative scriptures
                  are never hidden behind paywalls or intimidating language, but
                  open to anyone seeking clarity.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-6 -right-3 font-serif text-[8rem] leading-none font-light text-terracotta/[0.08]"
              >
                01
              </span>
            </motion.div>

            {/* 02 MISSION (Mist Sage) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-mistSage rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-emeraldDeep/15 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-white/70 text-emeraldDeep border border-emeraldDeep/15">
                    02 · Mission
                  </span>
                  <Globe className="w-5 h-5 text-emeraldDeep/70 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4 leading-snug">
                  Preserve, retranslate clearly, and share freely worldwide.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  Safeguarding authentic Agama texts digitally, translating them
                  into accurate, readable modern English, and sharing them
                  without barriers across the globe.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-6 -right-3 font-serif text-[8rem] leading-none font-light text-emeraldDeep/[0.08]"
              >
                02
              </span>
            </motion.div>

            {/* 03 IMPORTANCE (Blush Clay) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-blushClay rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-terracotta/20 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-white/70 text-terracotta border border-terracotta/20">
                    03 · Importance
                  </span>
                  <BookOpen className="w-5 h-5 text-terracotta/70 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4 leading-snug">
                  A stable reference for generations yet to come.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  In a noisy, fast-moving world, keeping these earliest recorded
                  discourses alive provides an enduring anchor for ethical
                  living, compassion, and quiet study.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-6 -right-3 font-serif text-[8rem] leading-none font-light text-terracotta/[0.08]"
              >
                03
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. TALKS & DISCOURSES (DYNAMIC FIREBASE VIDEOS) */}
      <section
        id="talks"
        className="bg-indigoNight text-cream py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-warmGold mb-2">
                MEDIA LIBRARY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-tight">
                Talks &amp; Discourses
              </h2>
              <p className="text-cream/75 text-sm sm:text-base mt-2 max-w-xl">
                Discourses, interviews, and study sessions by teachers and
                translators.
              </p>
            </div>
            <Link
              to="/video"
              className="inline-flex items-center gap-2 text-sm font-semibold text-warmGold hover:text-white border border-warmGold/40 hover:border-white px-5 py-2.5 rounded-full transition-colors self-start sm:self-auto"
            >
              <span>View All Talks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {talksLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 animate-pulse"
                >
                  <div className="aspect-video w-full bg-white/10 rounded-xl mb-4" />
                  <div className="h-5 w-3/4 bg-white/10 rounded mb-2" />
                  <div className="h-4 w-full bg-white/10 rounded" />
                </div>
              ))}
            </div>
          ) : talks.length === 0 ? (
            <div className="text-center bg-white/5 border border-white/10 rounded-2xl py-16">
              <p className="text-base font-medium text-cream/80">
                Talks &amp; videos will appear here soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {talks.map(({ id, title, description, thumbnailImg, position, category, duration }, idx) => (
                <motion.div
                  key={id ?? idx}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={`/video?id=${position}`}
                    className="h-full bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden group hover:border-warmGold/50 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-video overflow-hidden bg-black/30">
                        <img
                          src={[talk1Thumb, talk2Thumb, talk3Thumb][idx] || thumbnailImg}
                          alt={title || "Video discourse"}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-indigoNight/70 via-indigoNight/20 to-transparent group-hover:via-indigoNight/10 transition-colors flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-terracotta/90 backdrop-blur-md text-white flex items-center justify-center shadow-xl ring-4 ring-white/15 group-hover:scale-110 group-hover:bg-terracotta transition-all duration-300">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                        {duration && (
                          <span className="absolute bottom-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white">
                            {formatDuration(duration)}
                          </span>
                        )}
                      </div>
                      <div className="p-6 sm:p-7">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-warmGold bg-warmGold/10 border border-warmGold/20 mb-3">
                          {category || "Discourse"}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl text-white mb-2.5 group-hover:text-warmGold transition-colors leading-snug">
                          {title}
                        </h3>
                        {description && (
                          <p className="text-sm text-cream/75 leading-relaxed line-clamp-3">
                            {description}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. TEACHERS & TRANSLATORS */}
      <section
        id="teachers"
        className="bg-alabaster py-20 sm:py-28 px-5 sm:px-8 border-b border-hairline scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5">
              Guiding Voices
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ink">
              Our Teachers &amp; Translators
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Teacher 1 */}
            <motion.article
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-3xl border border-hairline overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-terracotta/30 transition-all duration-300"
            >
              <div className="sm:col-span-5 bg-emeraldDeep/10 min-h-[260px] overflow-hidden relative">
                <img
                  src={drLimImg}
                  alt="Datuk Dr. Lim Siow Jin (Acharya Nagajiva)"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>
              <div className="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between relative">
                <div>
                  <Quote className="w-7 h-7 text-terracotta/25 mb-4" />
                  <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-relaxed mb-6">
                    “By preserving these ancient Agama scriptures, we keep the
                    eternal flame of the Buddha’s wisdom alive for the generations
                    yet to come.”
                  </blockquote>
                </div>
                <div className="pt-5 border-t border-hairline">
                  <h3 className="font-semibold text-ink text-base">
                    Datuk Dr. Lim Siow Jin
                  </h3>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-terracotta bg-blushClay/60 px-2.5 py-0.5 rounded-full mt-1.5">
                    Acharya Nagajiva
                  </span>
                  <p className="text-xs text-muted mt-1.5">
                    Founder of DXN &amp; Sunyatee International Foundation
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Teacher 2 */}
            <motion.article
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-3xl border border-hairline overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-emeraldDeep/30 transition-all duration-300"
            >
              <div className="sm:col-span-5 bg-terracotta/10 min-h-[260px] overflow-hidden relative">
                <img
                  src={drRajeshImg}
                  alt="Dr. Rajesh Savera"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>
              <div className="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between relative">
                <div>
                  <Quote className="w-7 h-7 text-emeraldDeep/25 mb-4" />
                  <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-relaxed mb-6">
                    “Translation is more than converting words; it is the sacred
                    act of carrying ancient spiritual light into the modern mind.”
                  </blockquote>
                </div>
                <div className="pt-5 border-t border-hairline">
                  <h3 className="font-semibold text-ink text-base">
                    Dr. Rajesh Savera
                  </h3>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emeraldDeep bg-mistSage/80 px-2.5 py-0.5 rounded-full mt-1.5">
                    Teacher &amp; Contributor
                  </span>
                  <p className="text-xs text-muted mt-1.5">
                    Editorial &amp; Contemplative Study Guide
                  </p>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 8. READER REFLECTIONS */}
      <section className="bg-sageBand py-20 sm:py-24 px-5 sm:px-8 border-b border-hairline">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emeraldDeep mb-2.5">
              Reader Reflections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-ink">
              How readers use The Agamas every day.
            </h2>
          </div>

          <div className="w-full overflow-hidden">
            <div className="testimonials-marquee-container">
              {[false, true].map((isDuplicate, groupIdx) => (
                <div
                  key={groupIdx}
                  className="testimonials-marquee-group"
                  aria-hidden={isDuplicate ? "true" : undefined}
                >
                  {[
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
                  ].map((item) => (
                    <div
                      key={`${groupIdx}-${item.name}`}
                      className="testimonials-card group flex flex-col justify-between bg-white border border-[#ECECEC] rounded-[20px] p-[18px] lg:p-[24px] min-h-[220px] transition-colors duration-300 ease-in-out hover:border-[#cd5c3d] cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <svg
                          className="w-[32px] h-[32px] text-[#cd5c3d] fill-current mb-[16px]"
                          viewBox="0 0 24 24"
                        >
                          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                        </svg>
                        <p className="text-left text-[16px] lg:text-[16px] font-normal text-[#555555] leading-[1.8] font-sans">
                          “{item.quote}”
                        </p>
                      </div>
                      <div className="flex flex-col mt-4">
                        <div className="border-t border-[#ECECEC] my-[12px]" />
                        <div className="flex items-center gap-[12px]">
                          <div className="w-[40px] h-[40px] lg:w-[48px] lg:h-[48px] rounded-full bg-[#fdf8f4] border border-[#ECECEC] flex items-center justify-center shrink-0">
                            <span className="font-sans text-[18px] lg:text-[22px] font-bold text-[#cd5c3d] select-none">
                              {item.initial}
                            </span>
                          </div>
                          <div className="flex flex-col text-left">
                            <h4 className="font-sans text-[16px] lg:text-[16px] font-medium text-[#001E2D] mb-[4px] leading-none">
                              {item.name}
                            </h4>
                            <p className="font-sans text-[14px] lg:text-[15px] font-normal text-[#555555] leading-none">
                              {item.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section id="faq" className="bg-white py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-terracotta mb-2">
              QUESTIONS &amp; ANSWERS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors duration-200 ${isOpen
                    ? "bg-cream/70 border-terracotta/30"
                    : "bg-white border-hairline hover:border-ink/20"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-ink">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-terracotta text-white" : "bg-alabaster text-terracotta"
                        }`}
                    >
                      <Plus
                        className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                          }`}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm sm:text-base text-muted leading-relaxed pr-12">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="px-5 sm:px-8 py-12 sm:py-16 bg-cream">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto bg-gradient-to-br from-terracotta via-terracotta to-terracottaDark text-white rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden"
        >
          {/* Decorative editorial rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 rounded-full border border-white/15 bg-white/[0.03]"
          />

          <div className="max-w-xl relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest text-marigold mb-3">
              Sunyatee International Foundation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white leading-[1.15]">
              Have Questions? Connect With Us.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-cream/90 leading-relaxed">
              Whether you have a question about a translation, want to suggest a
              study topic, or simply wish to connect with our editorial team,
              we’re here to help.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0 relative z-10">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white text-ink hover:bg-marigold transition-colors text-sm font-semibold px-7 py-3.5 rounded-full shadow-md"
            >
              <span>Contact the Foundation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("reading-room")}
              className="inline-flex items-center justify-center whitespace-nowrap border border-white/40 text-white hover:bg-white/10 transition-colors text-sm font-semibold px-6 py-3.5 rounded-full cursor-pointer"
            >
              Return to Reading Room
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
