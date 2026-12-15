import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { ArrowRight, BookOpen, Globe, Play, Plus, Sparkles } from "lucide-react";
import { db, dbVideos } from "../firebase";
import SEO from "./SEO";
import { scrollToSectionById } from "../utils/scrollToSection";
import BookCover from "./common/BookCover";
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
        zh: "「入息長時，如實知入息長；出息長時，如實知出息長。」",
      },
      {
        num: "3.2",
        en: "“Training thus: ‘Experiencing the whole body, I shall breathe in; experiencing the whole body, I shall breathe out.’ Thus one calms bodily tension.”",
        zh: "「覺知一切身入息，覺知一切身出息，如是學。」",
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
        zh: "「善知識、善伴黨、善隨從者，此則是全梵行，非唯半也。」",
      },
      {
        num: "5.2",
        en: "“Relying on a wise friend, one cultivates clarity, ethical conduct, and freedom from needless suffering.”",
        zh: "「依善知識故，能修習明淨、戒行，得離諸苦。」",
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
        zh: "「善男子不殺生、不偷盜、不邪淫、不妄語、不飲酒。」",
      },
      {
        num: "7.2",
        en: "“By upholding these five trainings, one offers the gift of fearlessness to countless beings—and in return, enjoys a heart free from remorse.”",
        zh: "「持此五戒者，施無量眾生無畏，亦自得心無悔恨。」",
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
        zh: "「若諸眾生如我所知布施之果報，終不獨食而不惠施。」",
      },
      {
        num: "9.2",
        en: "“A generous heart is free from the stain of stinginess, open-handed, delighting in giving and sharing.”",
        zh: "「離慳貪垢，常樂惠施，心無吝惜。」",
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
        zh: "「如實知不善及不善根，如實知善及善根，是名正見。」",
      },
      {
        num: "11.2",
        en: "“When Right View leads the way, intention, speech, and action naturally align with wisdom and compassion.”",
        zh: "「正見為首，則正思惟、正語、正業皆隨順而生。」",
      },
    ],
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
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
  }, [location.hash]);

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
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-marigold/70 border border-warmGold/40 text-xs font-semibold tracking-wider uppercase text-ink mb-7">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              Free &amp; Open Digital Sanctuary · English &amp; 中文
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.65rem] font-normal tracking-tight text-ink leading-[1.08]">
              You don’t need to have it all figured out.{" "}
              <span className="italic text-terracotta">Just a place to start.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              The Agamas is a free, faithfully translated digital library of
              classical Buddhist and Indian wisdom—organized chapter by chapter
              in clear, modern language for anyone seeking calm, clarity, and
              understanding.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("reading-room")}
                className="inline-flex items-center justify-center gap-2.5 bg-terracotta text-white hover:bg-terracottaDark transition-all text-sm font-semibold px-7 py-4 rounded-full shadow-md shadow-terracotta/20 cursor-pointer"
              >
                Open Reading Room
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/video"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-ink border border-hairline hover:border-ink transition-all text-sm font-semibold px-6 py-4 rounded-full"
              >
                <span className="w-6 h-6 rounded-full bg-emeraldDeep text-white flex items-center justify-center">
                  <Play className="w-3 h-3 ml-0.5 fill-current" />
                </span>
                Watch Introduction
              </Link>
            </div>

            {/* Micro-proof strip */}
            <div className="mt-10 pt-7 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted font-medium">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emeraldDeep" />
                Sunyatee International Foundation
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                Zero Ads · Always Free
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigoNight" />
                Dual EN &amp; Classical 中文
              </span>
            </div>
          </div>

          {/* Right Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-hairline shadow-md aspect-[4/5] bg-alabaster">
                  <img
                    src={hero1Img}
                    alt="The Agamas Sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-hairline shadow-sm aspect-square bg-alabaster">
                  <img
                    src={hero2Img}
                    alt="Sacred Wisdom"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-hairline shadow-sm aspect-[4/3] bg-alabaster">
                  <img
                    src={hero3Img}
                    alt="Contemplative Offering"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Sanctuary Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-emeraldDeep text-white rounded-2xl px-5 py-4 shadow-xl border border-white/10 max-w-sm">
              <p className="text-[11px] uppercase tracking-widest text-warmGold font-semibold mb-1">
                Open Digital Sanctuary
              </p>
              <p className="text-sm font-medium leading-snug text-cream">
                100% Free Access · Chapter-by-Chapter · Dual Mode EN / 中文
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. START HERE: 3 COLOR-BLOCKED BENTO CARDS */}
      <section id="start-here" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5">
                Where to Begin
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ink">
                Ancient wisdom, made <span className="italic">immediately clear.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-muted max-w-md">
              Whether you have five minutes over morning tea or hours for
              scholarly research, everything here is structured to welcome you
              in.
            </p>
          </div>

          {/* 3 Bold Color-Blocked Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Deep Terracotta */}
            <article className="bg-terracotta text-cream rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-terracottaDark/40">
                  <img
                    src={bentoLearnImg}
                    alt="Warm sunlit pages of a classical book"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/15 text-marigold mb-4">
                  01 · What You’ll Learn
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-3">
                  Timeless foundations in plain language
                </h3>
                <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                  Explore awareness, mindful breathing, good conduct, generosity,
                  and the Five Precepts—explained clearly without dense academic
                  jargon.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-2 text-xs font-medium text-marigold">
                <span className="px-2.5 py-1 rounded-full bg-white/10">Awareness</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Breathing</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Five Precepts</span>
              </div>
            </article>

            {/* Card 2: Deep Forest Emerald */}
            <article className="bg-emeraldDeep text-cream rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-black/20">
                  <img
                    src={bentoGainImg}
                    alt="Calm nature and morning sunlight for reflection"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-warmGold/20 text-warmGold mb-4">
                  02 · What You’ll Gain
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-3">
                  A calmer mind &amp; grounded perspective
                </h3>
                <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
                  Move beyond theory into daily clarity. Each chapter offers
                  practical reflection you can actually apply to work,
                  relationships, and inner peace.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-2 text-xs font-medium text-warmGold">
                <span className="px-2.5 py-1 rounded-full bg-white/10">Daily Clarity</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Inner Calm</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Practical Wisdom</span>
              </div>
            </article>

            {/* Card 3: Midnight Indigo */}
            <article className="bg-indigoNight text-cream rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-black/20">
                  <img
                    src={bentoForImg}
                    alt="Quiet desk with journal and books for study"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-paleSky/15 text-paleSky mb-4">
                  03 · Who It’s For
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-3">
                  Open to every curious mind
                </h3>
                <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
                  Designed equally for complete beginners, daily contemplative
                  readers, philosophy students, and academic researchers comparing
                  classical texts.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-2 text-xs font-medium text-paleSky">
                <span className="px-2.5 py-1 rounded-full bg-white/10">Beginners</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Daily Readers</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Researchers</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE READING ROOM */}
      <section
        id="reading-room"
        className="py-16 sm:py-24 px-5 sm:px-8 bg-alabaster/70 border-y border-hairline scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2">
                Interactive Reading Room
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ink">
                Read a chapter right now.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-muted max-w-md">
              Switch between English and parallel classical Chinese, adjust
              typography size, or pick a gentle paper tint that suits your eyes.
            </p>
          </div>

          {/* Reader Frame */}
          <div className="bg-white border border-hairline rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 mb-16">
            {/* Left Sidebar: Chapter Selector */}
            <aside className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-hairline bg-cream/70 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-ink">
                  Core Chapters
                </span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-marigold text-ink">
                  5 Featured
                </span>
              </div>

              <div
                className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0"
                role="tablist"
                aria-label="Scripture Chapters"
              >
                {interactiveChapters.map((chap, idx) => {
                  const isSelected = idx === activeChapterIdx;
                  return (
                    <button
                      key={chap.title}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`shrink-0 lg:shrink text-left px-4 py-3 rounded-2xl transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-emeraldDeep text-white border-emeraldDeep shadow-sm"
                          : "bg-white border-hairline text-ink hover:border-terracotta/50"
                      }`}
                    >
                      <span className="block text-sm font-semibold whitespace-nowrap lg:whitespace-normal">
                        {chap.title}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 whitespace-nowrap lg:whitespace-normal ${
                          isSelected ? "text-warmGold" : "text-muted"
                        }`}
                      >
                        {chap.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Main Reader Pane */}
            <div
              className={`lg:col-span-8 xl:col-span-9 flex flex-col transition-colors duration-300 ${
                readerTheme === "sepia"
                  ? "bg-[#F7EFE2] text-[#261F18]"
                  : readerTheme === "sage"
                  ? "bg-[#EEF5F0] text-[#14241D]"
                  : "bg-white text-ink"
              }`}
            >
              {/* Toolbar */}
              <div className="px-5 sm:px-8 py-4 border-b border-hairline/80 bg-white/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3">
                {/* Language Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-full bg-cream border border-hairline text-xs font-semibold"
                  role="group"
                  aria-label="Language Mode"
                >
                  <button
                    type="button"
                    onClick={() => setReaderLang("en")}
                    className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      readerLang === "en"
                        ? "bg-ink text-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderLang("parallel")}
                    className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      readerLang === "parallel"
                        ? "bg-ink text-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Dual Mode (EN + 中文)
                  </button>
                </div>

                {/* Right Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Reading Theme Tint Switcher */}
                  <div
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-cream border border-hairline"
                    role="group"
                    aria-label="Reading theme tint"
                  >
                    <button
                      type="button"
                      onClick={() => setReaderTheme("paper")}
                      title="Paper White"
                      className={`w-4 h-4 rounded-full bg-white transition-transform cursor-pointer ${
                        readerTheme === "paper"
                          ? "border-2 border-terracotta scale-110"
                          : "border border-hairline hover:scale-110"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setReaderTheme("sepia")}
                      title="Warm Sepia"
                      className={`w-4 h-4 rounded-full bg-[#F3E5CE] transition-transform cursor-pointer ${
                        readerTheme === "sepia"
                          ? "border-2 border-terracotta scale-110"
                          : "border border-hairline hover:scale-110"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setReaderTheme("sage")}
                      title="Calm Sage"
                      className={`w-4 h-4 rounded-full bg-[#DCECE3] transition-transform cursor-pointer ${
                        readerTheme === "sage"
                          ? "border-2 border-terracotta scale-110"
                          : "border border-hairline hover:scale-110"
                      }`}
                    />
                  </div>

                  {/* Plain-English Note Toggle */}
                  <button
                    type="button"
                    aria-pressed={showPlainNote}
                    onClick={() => setShowPlainNote((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                      showPlainNote
                        ? "border-terracotta bg-marigold/60 text-ink"
                        : "border-hairline bg-cream text-muted hover:text-ink"
                    }`}
                  >
                    <span>Plain-English Note</span>
                  </button>

                  {/* Font Size */}
                  <div
                    className="inline-flex items-center rounded-full border border-hairline bg-cream overflow-hidden"
                    role="group"
                    aria-label="Adjust font size"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setReaderFontScale((s) => Math.max(0.85, +(s - 0.1).toFixed(2)))
                      }
                      className="px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink hover:bg-white transition-colors cursor-pointer"
                      title="Decrease text size"
                    >
                      A−
                    </button>
                    <span className="w-px h-4 bg-hairline" />
                    <button
                      type="button"
                      onClick={() =>
                        setReaderFontScale((s) => Math.min(1.25, +(s + 0.1).toFixed(2)))
                      }
                      className="px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink hover:bg-white transition-colors cursor-pointer"
                      title="Increase text size"
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>

              {/* Scripture Content */}
              <div className="p-6 sm:p-10 lg:p-12 flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2">
                      {currentChapter.source}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-4xl font-normal tracking-tight">
                      {currentChapter.title} ({currentChapter.subtitle})
                    </h3>
                  </div>

                  {showPlainNote && (
                    <div className="mb-8 p-5 rounded-2xl bg-marigold/65 border border-warmGold/50">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-terracotta mb-1.5">
                        Plain-English Note for First-Time Readers
                      </p>
                      <p className="text-sm text-ink/90 leading-relaxed">
                        {currentChapter.note}
                      </p>
                    </div>
                  )}

                  <div className="space-y-6">
                    {currentChapter.verses.map((v) => (
                      <div key={v.num} className="flex gap-3.5 sm:gap-4">
                        <span className="font-sans text-xs font-bold text-terracotta/80 pt-1.5 select-none shrink-0">
                          {v.num}
                        </span>
                        {readerLang === "parallel" ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 flex-1">
                            <p
                              className="font-serif leading-[1.75]"
                              style={{ fontSize: `${1.15 * readerFontScale}rem` }}
                            >
                              {v.en}
                            </p>
                            <p
                              className="font-zh text-muted leading-relaxed md:border-l md:border-hairline md:pl-6"
                              style={{ fontSize: `${1.05 * readerFontScale}rem` }}
                            >
                              {v.zh}
                            </p>
                          </div>
                        ) : (
                          <div className="max-w-prose">
                            <p
                              className="font-serif leading-[1.75]"
                              style={{ fontSize: `${1.15 * readerFontScale}rem` }}
                            >
                              {v.en}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Navigation */}
                <div className="mt-10 pt-6 border-t border-hairline/80 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveChapterIdx(
                        (i) =>
                          (i - 1 + interactiveChapters.length) %
                          interactiveChapters.length
                      )
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition-colors py-2 px-3 -ml-3 rounded-full cursor-pointer"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Chapter {activeChapterIdx + 1} of {interactiveChapters.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveChapterIdx(
                        (i) => (i + 1) % interactiveChapters.length
                      )
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold bg-ink text-white hover:bg-terracotta transition-colors py-2.5 px-5 rounded-full cursor-pointer"
                  >
                    <span>Next: {nextChapter.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* All Sacred Sutras (Dynamic Firebase Books) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted mb-2">
                COMPLETE LIBRARY
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-tight">
                All Sacred <span className="italic text-terracotta">Sutras</span>
              </h3>
              <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">
                Select any volume below to browse its chapters, read
                side-by-side translations, or download study PDFs.
              </p>
            </div>
          </div>

          {lessonsLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[...Array(4)].map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-hairline flex flex-col sm:flex-row gap-6 animate-pulse"
                >
                  <div className="w-full sm:w-44 aspect-[2/3] bg-alabaster rounded-xl shrink-0" />
                  <div className="flex-1 space-y-3 py-2">
                    <div className="h-6 w-3/4 bg-alabaster rounded" />
                    <div className="h-4 w-1/2 bg-alabaster rounded" />
                    <div className="h-16 w-full bg-alabaster rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : lessons.length === 0 ? (
            <div className="text-center text-muted bg-white border border-hairline rounded-3xl py-16">
              <p className="text-base font-medium">No texts available yet.</p>
              <p className="text-sm mt-1">Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              {lessons.map(
                ({ id, name, imageUrl, description, author, chapterCount = 0 }, i) => {
                  const bookAuthor =
                    author || "Datuk Dr Lim Siow Jin (Acharya Nagajiva)";
                  return (
                    <div
                      key={id || i}
                      onClick={() => navigate(`/chapters/${id}`)}
                      className="bg-white rounded-3xl p-6 sm:p-7 border border-hairline shadow-xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-stretch gap-6 group cursor-pointer"
                    >
                      <div className="relative aspect-[2/3] w-full max-w-[200px] sm:w-[175px] shrink-0 rounded-xl overflow-hidden border border-hairline shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
                        <BookCover
                          imageUrl={imageUrl}
                          title={name}
                          author={bookAuthor}
                        />
                        <div className="absolute top-2.5 right-2.5 z-20">
                          <span className="bg-ink/90 text-cream text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                            {chapterCount} CHAPTER{chapterCount !== 1 ? "S" : ""}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col justify-between text-center sm:text-left min-w-0">
                        <div>
                          <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-ink leading-snug mb-1.5 group-hover:text-terracotta transition-colors">
                            {name}
                          </h3>
                          <p className="font-serif italic text-sm text-terracotta mb-3">
                            By {bookAuthor}
                          </p>
                          <p className="text-sm sm:text-[15px] text-muted leading-relaxed line-clamp-3">
                            {description ||
                              "Authentic ancient scriptures translated with care and devotion."}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-hairline/70 flex justify-center sm:justify-start">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-ink group-hover:text-terracotta transition-colors">
                            <span>Read Book</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. EMERALD DEEP VISUAL STORY BAND */}
      <section className="bg-emeraldDeep text-cream py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-warmGold mb-4">
              Every Journey is Unique
            </p>
            <blockquote className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15] text-white">
              “Wisdom is not meant to remain locked inside dusty archives. It
              belongs in the quiet moments of ordinary life.”
            </blockquote>
          </div>

          {/* 4-Photo Horizontal Visual Story Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                img: journeyHeritageImg,
                num: "01 · Heritage",
                text: "Preserving centuries-old discourses with scholarly care.",
              },
              {
                img: journeyMindfulnessImg,
                num: "02 · Mindfulness",
                text: "Simple, steady practices for breath and awareness.",
              },
              {
                img: journeyTranslationImg,
                num: "03 · Translnpm run ation",
                text: "Classical Chinese rendered faithfully into living English.",
              },
              {
                img: journeyModernStudyImg,
                num: "04 · Modern Study",
                text: "Built for peaceful reading on any phone, tablet, or desk.",
                imgClass: "object-[70%_center]",
              },
            ].map((item) => (
              <figure key={item.num} className="group">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-black/20 mb-3.5 border border-white/10">
                  <img
                    src={item.img}
                    alt={item.num}
                    className={`w-full h-full object-cover ${item.imgClass || "object-center"} transition-transform duration-700 group-hover:scale-105`}
                  />
                </div>
                <figcaption>
                  <span className="text-xs font-bold uppercase tracking-widest text-warmGold block mb-1">
                    {item.num}
                  </span>
                  <p className="text-sm text-cream/85">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VISION, MISSION & IMPORTANCE */}
      <section id="mission" className="py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5">
              Sunyatee International Foundation
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ink">
              Why we built this library—and why it stays free.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 01 VISION (Warm Marigold) */}
            <div className="bg-marigold rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-warmGold/40">
              <div>
                <span className="font-serif text-4xl font-light text-terracotta block mb-6">
                  01
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-ink/70 mb-2">
                  Vision
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4">
                  Agama wisdom within reach of every sincere reader.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  We envision a world where classical contemplative scriptures
                  are never hidden behind paywalls or intimidating language, but
                  open to anyone seeking clarity.
                </p>
              </div>
            </div>

            {/* 02 MISSION (Mist Sage) */}
            <div className="bg-mistSage rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-emeraldDeep/10">
              <div>
                <span className="font-serif text-4xl font-light text-emeraldDeep block mb-6">
                  02
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-emeraldDeep/80 mb-2">
                  Mission
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4">
                  Preserve, retranslate clearly, and share freely worldwide.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  Safeguarding authentic Agama texts digitally, translating them
                  into accurate, readable modern English, and sharing them
                  without barriers across the globe.
                </p>
              </div>
            </div>

            {/* 03 IMPORTANCE (Blush Clay) */}
            <div className="bg-blushClay rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-terracotta/15">
              <div>
                <span className="font-serif text-4xl font-light text-terracotta block mb-6">
                  03
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-terracotta/90 mb-2">
                  Importance
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4">
                  A stable reference for generations yet to come.
                </h3>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  In a noisy, fast-moving world, keeping these earliest recorded
                  discourses alive provides an enduring anchor for ethical
                  living, compassion, and quiet study.
                </p>
              </div>
            </div>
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
                <Link
                  key={id ?? idx}
                  to={`/video?id=${position}`}
                  className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-warmGold/50 transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden bg-black/30">
                      <img
                        src={[talk1Thumb, talk2Thumb, talk3Thumb][idx] || thumbnailImg}
                        alt={title || "Video discourse"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-indigoNight/30 group-hover:bg-indigoNight/15 transition-colors flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-terracotta text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                      {duration && (
                        <span className="absolute bottom-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/65 text-white">
                          {formatDuration(duration)}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-warmGold block mb-2">
                        {category || "Discourse"}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-white mb-2 group-hover:text-warmGold transition-colors leading-snug">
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
            <article className="bg-white rounded-3xl border border-hairline overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-emeraldDeep/10 min-h-[240px] overflow-hidden">
                <img
                  src={drLimImg}
                  alt="Datuk Dr. Lim Siow Jin (Acharya Nagajiva)"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-relaxed mb-6">
                  “By preserving these ancient Agama scriptures, we keep the
                  eternal flame of the Buddha’s wisdom alive for the generations
                  yet to come.”
                </blockquote>
                <div className="pt-5 border-t border-hairline">
                  <h3 className="font-semibold text-ink text-base">
                    Datuk Dr. Lim Siow Jin
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta mt-0.5">
                    Acharya Nagajiva
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Founder of DXN &amp; Sunyatee International Foundation
                  </p>
                </div>
              </div>
            </article>

            {/* Teacher 2 */}
            <article className="bg-white rounded-3xl border border-hairline overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-terracotta/10 min-h-[240px] overflow-hidden">
                <img
                  src={drRajeshImg}
                  alt="Dr. Rajesh Savera"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-relaxed mb-6">
                  “Translation is more than converting words; it is the sacred
                  act of carrying ancient spiritual light into the modern mind.”
                </blockquote>
                <div className="pt-5 border-t border-hairline">
                  <h3 className="font-semibold text-ink text-base">
                    Dr. Rajesh Savera
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emeraldDeep mt-0.5">
                    Teacher &amp; Contributor
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Editorial &amp; Contemplative Study Guide
                  </p>
                </div>
              </div>
            </article>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                quote:
                  "I read one short chapter every morning before checking my phone. The plain-English notes make it immediately grounding.",
                name: "Anjali P.",
                role: "Daily Reader",
              },
              {
                quote:
                  "Finally a scripture website that feels calm and modern. The typography makes long reading sessions effortless.",
                name: "Rohan K.",
                role: "Student of Philosophy",
              },
              {
                quote:
                  "Being able to toggle the classical Chinese side-by-side with the English translation saves hours of cross-referencing.",
                name: "Meera S.",
                role: "Researcher",
              },
              {
                quote:
                  "I knew nothing about the Agamas before visiting. Within five minutes I was reading about good friendship and feeling right at home.",
                name: "Vikram D.",
                role: "General Reader",
              },
            ].map((item) => (
              <article
                key={item.name}
                className="bg-white rounded-2xl p-6 border border-emeraldDeep/10 flex flex-col justify-between"
              >
                <p className="font-serif text-lg text-ink leading-relaxed mb-6">
                  “{item.quote}”
                </p>
                <div className="pt-4 border-t border-hairline">
                  <p className="font-semibold text-sm text-ink">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section id="faq" className="bg-white py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted mb-2">
              QUESTIONS &amp; ANSWERS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-ink">
                      {faq.q}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-terracotta shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="px-5 sm:px-8 py-12 sm:py-16 bg-cream">
        <div className="max-w-7xl mx-auto bg-terracotta text-white rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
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
              className="inline-flex items-center justify-center whitespace-nowrap bg-white text-ink hover:bg-marigold transition-colors text-sm font-semibold px-7 py-3.5 rounded-full shadow-md"
            >
              Contact the Foundation
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("reading-room")}
              className="inline-flex items-center justify-center whitespace-nowrap border border-white/40 text-white hover:bg-white/10 transition-colors text-sm font-semibold px-6 py-3.5 rounded-full cursor-pointer"
            >
              Return to Reading Room
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
