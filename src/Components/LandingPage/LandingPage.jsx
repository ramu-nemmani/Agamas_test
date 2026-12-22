import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { db, dbVideos } from "../../firebase";
import SEO from "../SEO";
import { scrollToSectionById } from "../../utils/scrollToSection";
import HeroSection from "./HeroSection";
import InteractiveReadingRoom from "./InteractiveReadingRoom";
import TalksSection from "./TalksSection";
import VisionMissionSection from "./VisionMissionSection";
import GuideSection from "./GuideSection";
import TestimonialsSection from "./TestimonialsSection";
import FaqSection from "./FaqSection";
import CtaSection from "./CtaSection";
import bentoLearnImg from "../../assets/bento-learn.jpg";
import bentoGainImg from "../../assets/bento-gain.jpg";
import bentoForImg from "../../assets/bento-for.jpg";
import hero1Img from "../../assets/hero-1.jpg";
import hero2Img from "../../assets/hero-2.jpg";
import hero3Img from "../../assets/hero-3.jpg";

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
  const [lessons, setLessons] = useState([]);
  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [talks, setTalks] = useState([]);
  const [talksLoading, setTalksLoading] = useState(true);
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
      if (id === "library") {
        window.dispatchEvent(new CustomEvent("agamas:go-library"));
      } else {
        scrollToSectionById(id, "smooth");
      }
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

      {/* 1. EDITORIAL HERO & LIBRARY SPLIT SECTION */}
      <HeroSection lessons={lessons} />

      {/* 2. VISION & MISSION */}
      <VisionMissionSection />

      {/* 3. VIDEOS / TALKS & DISCOURSES */}
      <TalksSection
        talks={talks}
        talksLoading={talksLoading}
        formatDuration={formatDuration}
      />

      {/* 4. INTERACTIVE READING ROOM */}
      <InteractiveReadingRoom />

      {/* 5. GUIDE (TEACHERS & TRANSLATORS) */}
      <GuideSection />

      {/* 6. TESTIMONIALS (READER REFLECTIONS) */}
      <TestimonialsSection />

      {/* 7. FAQ ACCORDION */}
      <FaqSection faqs={faqs} />

      {/* 8. FINAL CTA */}
      <CtaSection />
    </div>
  );
}
