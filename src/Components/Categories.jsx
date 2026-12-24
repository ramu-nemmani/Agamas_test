import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
  setDoc,
} from "firebase/firestore";
import { ArrowLeft, ChevronDown, Download, Search, BookOpen } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useLanguages } from "../context/LanguageContext";
import { db, auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";
import SEO from "./SEO";
import { useReadingProgress } from "../hooks/useReadingProgress";

export default function Categories() {
  const { languages } = useLanguages();
  const [searchParams] = useSearchParams();
  const { id } = useParams();
  const lang = searchParams.get("lang");

  const langMap = {};
  languages.forEach((item) => {
    const shortKey = item.shortForm;
    if (shortKey) {
      langMap[shortKey] = item.id;
    }
  });

  const { progress } = useReadingProgress();
  const currentBookProgress = progress.find(p => p.bookId === id);

  const [searchTerm, setSearchTerm] = useState("");
  const [chapters, setChapters] = useState([]);
  const [lesson, setLesson] = useState({});
  const [usedLanguages, setUsedLanguages] = useState([]);
  const { user } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [loading, setLoading] = useState(true);

  const triggerDownload = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename || "download.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      // Fallback if CORS prevents fetch
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.download = filename || "download.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const executeDownload = async (actionToRun) => {
    const action = actionToRun || pendingAction;
    if (action?.pdfLink) {
      const filename = `${action.cat?.name || "chapter"}_${lang || "en"}.pdf`;
      await triggerDownload(action.pdfLink, filename);

      const currentUser = auth.currentUser || user;
      if (currentUser && action.cat) {
        try {
          await setDoc(doc(collection(db, "downloads")), {
            userId: currentUser.uid,
            chapterId: action.cat.id,
            chapterName: action.cat.name || "",
            lessonId: id,
            lessonName: lesson?.name || "",
            language: lang || "",
            pdfLink: action.pdfLink,
            timestamp: new Date().toISOString()
          });
        } catch (err) {
          console.error("Error saving download history:", err);
        }
      }
    } else {
      alert("PDF not available for the selected language.");
    }
  };

  const handleDownload = async (cat) => {
    const link = cat.pdfLink ? cat.pdfLink[langMap[lang]] : "";
    const action = { type: 'download', pdfLink: link, cat };
    setPendingAction(action);
    const currentUser = auth.currentUser || user;
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    if (link) {
      await executeDownload(action);
    } else {
      alert("PDF not available for the selected language.");
    }
  };

  const executePendingAction = () => {
    if (pendingAction?.type === 'download') {
      executeDownload(pendingAction);
    }
    setPendingAction(null);
  };

  const fetchLesson = async () => {
    const snapshot = await getDoc(doc(db, "lessons", id));
    if (!snapshot.exists()) {
      navigate("/");
      return;
    }
    setLesson(snapshot.data());
  };

  const fetchChapters = async () => {
    try {
      setLoading(true);
      const q = query(
        collection(db, "chapters"),
        where("lessonId", "==", id),
        orderBy("position"),
      );
      const snapshot = await getDocs(q);
      const chaptersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Render chapters immediately so the page displays instantly!
      setChapters(chaptersData);
      setLoading(false);

      // Extract used languages from chapter pdfLink keys if present, or all available languages
      const used = new Set();
      chaptersData.forEach((c) => {
        if (c.pdfLink) {
          Object.keys(c.pdfLink).forEach((lid) => used.add(lid));
        }
      });
      if (used.size > 0) {
        setUsedLanguages(Array.from(used));
      }
    } catch (error) {
      console.error("fetchChapters error:", error);
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const filteredCategories = chapters.filter((cat) => {
    const matchesSearch = cat.name.toLowerCase().includes(searchTerm);
    return matchesSearch;
  });

  const filteredLanguages = React.useMemo(() => {
    const base = usedLanguages.length === 0 ? languages : languages.filter(l => usedLanguages.includes(l.id));
    return base.filter((l) => {
      const sf = (l.shortForm || "").trim();
      const nm = (l.name || "").trim();
      return !sf.includes("-") && !/\bto\b/i.test(nm);
    });
  }, [languages, usedLanguages]);

  useEffect(() => {
    if (!lang) navigate("?lang=CN-EN");
    fetchLesson();
    fetchChapters();
  }, []);

  return (
    <div className="agamas-inner-page">
      <SEO
        title={
          lesson?.name
            ? `${lesson.name} - The Agamas`
            : "Categories - The Agamas"
        }
        description={
          lesson?.name
            ? `Explore chapters for ${lesson.name} on The Agamas.`
            : "Explore categories and chapters on The Agamas."
        }
        name="The Agamas"
        type="website"
      />

      <div className="agamas-inner-wrap">
        {/* Back Link */}
        <div>
          <button
            type="button"
            onClick={() => navigate(`/#library`)}
            className="agamas-inner-back bg-transparent border-0 p-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </button>
        </div>

        {/* ── Page Header / Title & Controls ───────────────────────────────── */}
        <div className="relative mb-10">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="agamas-inner-eyebrow">All Chapters</div>
            <h1 className="agamas-inner-title">
              {lesson.name || "Loading…"}
            </h1>
            <p className="agamas-inner-subtitle">
              Select a chapter to view all verses or search below.
            </p>
          </div>

          {/* Language selector */}
          <div className="flex justify-center mt-5 md:mt-0 md:absolute md:top-2 md:right-0 z-10">
            <div className="relative">
              <select
                className="appearance-none bg-[#fffdf9] border border-[#e4d5ca] text-[#2a0d10] text-sm rounded-full px-4 py-2.5 pr-9 outline-none focus:border-[#63001e] focus:ring-2 focus:ring-[#63001e]/10 transition cursor-pointer"
                value={lang || ""}
                onChange={(e) => navigate("?lang=" + e.target.value)}
              >
                {filteredLanguages.map((l) => (
                  <option key={l.id} value={l.shortForm}>
                    {l.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#63001e]" />
            </div>
          </div>
        </div>

        {/* ── Search Bar ───────────────────────────────────────────────────── */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#63001e]/55" />
            <input
              type="text"
              onChange={handleSearch}
              placeholder="Search chapters…"
              className="agamas-inner-input w-full pl-11 pr-4 py-3 !rounded-full"
            />
          </div>
        </div>

        {/* ── Chapter Cards List ───────────────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          {filteredCategories.map((cat, cIndex) => {
            const displayName = cat.name
              ? cat.name.replace(
                /^Chapter\s+[a-zA-Z\-]+:/i,
                `Chapter ${cIndex + 1}:`
              )
              : "";
            return (
              <div
                key={cat.id}
                onClick={() =>
                  navigate(`/chapter-view/${id}/${cat.id}?lang=${lang || "EN"}`)
                }
                className="group flex justify-between items-center gap-4 px-5 sm:px-6 py-4 sm:py-5 rounded-2xl border-0 bg-[#fffdf9] hover:bg-[#f7dee3]/60 cursor-pointer transition-colors duration-150"
              >
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#63001e] text-white flex items-center justify-center text-xs shrink-0">
                    {String(cIndex + 1).padStart(2, "0")}
                  </div>
                  <h3
                    className="text-[17px] sm:text-[19px] leading-snug text-[#2a0d10] group-hover:text-[#63001e] transition-colors truncate sm:whitespace-normal"
                    style={{
                      fontFamily: '"Crimson Text", Georgia, serif',
                      fontWeight: 400,
                    }}
                  >
                    {displayName}
                  </h3>
                </div>

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs rounded-full px-3.5 py-2 bg-[#f7dee3] text-[#3d0012] hover:bg-[#63001e] hover:text-[#f6efe6] transition-colors cursor-pointer border-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(cat);
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Download</span>
                  </button>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="agamas-inner-card px-6 py-14 text-center">
              <p className="agamas-inner-card-body">Loading chapters...</p>
            </div>
          )}

          {!loading && filteredCategories.length === 0 && (
            <div className="agamas-inner-card px-6 py-14 text-center">
              <p className="agamas-inner-card-body">
                No chapters match your search.
              </p>
              <p className="text-sm text-[#705054] mt-1">
                Try a different keyword.
              </p>
            </div>
          )}
        </div>

        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={() => {
            setAuthModalOpen(false);
            setTimeout(() => executePendingAction(), 100);
          }}
        />
      </div>
    </div>
  );
}
