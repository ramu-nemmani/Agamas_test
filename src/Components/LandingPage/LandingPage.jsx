import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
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

let handledInitialReload = false;

export default function LandingPage() {
  const location = useLocation();
  const [lessons, setLessons] = useState([]);
  const [talks, setTalks] = useState([]);
  const [talksLoading, setTalksLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchLessons() {
      try {
        const q = query(collection(db, "lessons"), orderBy("position"));
        const snapshot = await getDocs(q);
        const initialLessons = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
          chapterCount: 0,
        }));

        if (isMounted) {
          setLessons(initialLessons);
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
