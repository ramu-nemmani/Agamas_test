import { collection, getDocs } from "firebase/firestore";
import { Play, ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { db } from "../../firebase";
import "../LandingPage/InnerPages.css";

/* ── Skeleton ──────────────────────────────────────────────────────── */
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse rounded-xl bg-[#efe5da] ${className}`} />
);

/* ── Empty State ───────────────────────────────────────────────────── */
const EmptyState = () => (
  <div className="agamas-inner-card flex flex-col items-center justify-center py-24 text-center">
    <div className="mb-4 h-14 w-14 rounded-full bg-[#f7dee3] flex items-center justify-center">
      <Play className="w-6 h-6 text-[#63001e]" />
    </div>
    <h3 className="agamas-inner-card-title text-xl">No tutorials yet</h3>
    <p className="agamas-inner-card-body mt-1 max-w-sm text-sm">
      Tutorials will appear here as soon as they're published.
    </p>
  </div>
);

/* ── Badge ─────────────────────────────────────────────────────────── */
const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-[#f7dee3] border border-[#63001e]/15 px-2.5 py-0.5 text-xs text-[#63001e] whitespace-nowrap shrink-0">
    {children}
  </span>
);

/* ── Video Card ────────────────────────────────────────────────────── */
const VideoCard = ({ video, onClick, active }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#63001e] focus-visible:ring-offset-2 text-left cursor-pointer ${
        active ? "bg-[#f7dee3]/45" : "bg-[#fffdf9]"
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#2a0d10]">
        <img
          src={video.thumbnailURL}
          alt={video.title}
          className="aspect-video w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Play overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <div className="rounded-full bg-[#fffdf9]/95 p-3 shadow-lg">
            <Play className="h-5 w-5 text-[#63001e] fill-[#63001e]" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 bg-[#fffdf9] p-4">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="line-clamp-2 text-base leading-snug text-[#63001e]"
            style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
          >
            {video.title}
          </h3>
          {video?.label && <Badge>{video.label}</Badge>}
        </div>
        {video?.description && (
          <p className="line-clamp-2 text-sm leading-relaxed text-[#2a0d10]/75">
            {video.description}
          </p>
        )}
      </div>
    </button>
  );
};

/* ── Main Page ─────────────────────────────────────────────────────── */
export default function TutorialsPage() {
  const [loading, setLoading] = useState(false);
  const [tutorials, setTutorials] = useState([]);
  const [selectedTutorial, setSelectedTutorial] = useState(undefined);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("id");
  const currentQueryId = searchParams.get("id");

  useEffect(() => {
    async function fetchTutorials() {
      setLoading(true);
      setError("");
      try {
        const snapshot = await getDocs(collection(db, "tutorials"));
        const list = snapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            title: d.title || "Untitled Tutorial",
            description: d.description || "",
            position: Number(d.position ?? d.Position ?? 99),
            videoURL: d.videoURL || d.VideoURL || "",
            thumbnailURL: d.thumbnailURL || d.thumbnailURl || d.thumnailURL || "",
            category: d.category || "tutorial",
            label: `Part ${d.position ?? d.Position ?? ""}`,
          };
        });

        // Sort by position ascending
        list.sort((a, b) => a.position - b.position);
        setTutorials(list);

        const initialTutorial =
          list.find((v) => String(v.position) === String(requestedId)) ||
          list.find((v) => String(v.id) === String(requestedId)) ||
          list[0];

        setSelectedTutorial(initialTutorial);
      } catch (e) {
        setError("Failed to load tutorials. Please try again.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchTutorials();
  }, []);

  useEffect(() => {
    if (!selectedTutorial) return;
    setIsPlaying(false);
    const selectedId = String(selectedTutorial.position ?? selectedTutorial.id);
    if (currentQueryId === selectedId) return;
    setSearchParams({ id: selectedId }, { replace: true });
  }, [selectedTutorial, currentQueryId, setSearchParams]);

  // Arrow key navigation
  useEffect(() => {
    const handler = (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const idx = tutorials.findIndex((v) => v.id === selectedTutorial?.id);
      if (idx === -1) return;
      if (e.key === "ArrowRight" && idx < tutorials.length - 1) {
        setSelectedTutorial(tutorials[idx + 1]);
      }
      if (e.key === "ArrowLeft" && idx > 0) {
        setSelectedTutorial(tutorials[idx - 1]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [tutorials, selectedTutorial]);

  const handleSelectTutorial = (tutorial) => {
    setSelectedTutorial(tutorial);
    setIsPlaying(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlayVideo = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Play interrupted:", err);
      });
    }
  };

  const hasTutorials = tutorials && tutorials.length > 0;

  return (
    <div className="agamas-inner-page">
      <div className="agamas-inner-wrap">
        <Link to="/" className="agamas-inner-back">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* ── Page Header ────────────────────────────────────────────── */}
        <section className="text-center max-w-3xl mx-auto mb-12">
          <div className="agamas-inner-eyebrow">Tutorials</div>
          <h1 className="agamas-inner-title">
            Step-by-Step <span>Video Guides</span>
          </h1>
          <p className="agamas-inner-subtitle max-w-2xl">
            Learn how to explore The Agamas, use reading features, and navigate
            translations.
          </p>
        </section>

        {/* ── Player + Meta ───────────────────────────────────────── */}
        <section className="items-start gap-6 mb-12">
          <div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-0 bg-[#2a0d10] group">
              {loading && (
                <Skeleton className="aspect-video w-full rounded-none bg-[#491827]" />
              )}
              {!loading && hasTutorials && (
                <>
                  <video
                    ref={videoRef}
                    key={selectedTutorial?.id}
                    className="aspect-video h-full w-full object-cover"
                    src={selectedTutorial?.videoURL}
                    poster={selectedTutorial?.thumbnailURL}
                    controls
                    controlsList="nodownload"
                    onContextMenu={(e) => e.preventDefault()}
                    preload="metadata"
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                  />
                  {!isPlaying && selectedTutorial?.thumbnailURL && (
                    <div
                      onClick={handlePlayVideo}
                      className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
                    >
                      <img
                        src={selectedTutorial.thumbnailURL}
                        alt={selectedTutorial.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="relative z-10 rounded-full bg-[#ff99d3] p-4 shadow-xl text-[#3d0012] group-hover:scale-110 group-hover:bg-[#63001e] group-hover:text-[#f6efe6] transition-all duration-200">
                        <Play className="h-8 w-8 fill-current ml-0.5" />
                      </div>
                    </div>
                  )}
                </>
              )}
              {!loading && !hasTutorials && (
                <div className="aspect-video flex items-center justify-center">
                  <Play className="w-12 h-12 text-[#f6efe6]/30" />
                </div>
              )}
            </div>

            {/* Title & Description */}
            <div className="pt-5">
              {loading ? (
                <>
                  <Skeleton className="mb-2 h-7 w-2/3" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="mt-2 h-4 w-4/6" />
                </>
              ) : hasTutorials ? (
                <>
                  <h2 className="agamas-inner-card-title">
                    {selectedTutorial?.title}
                  </h2>
                  {selectedTutorial?.description && (
                    <p className="agamas-inner-card-body mt-2">
                      {selectedTutorial.description}
                    </p>
                  )}
                </>
              ) : null}
            </div>
          </div>
        </section>

        {/* ── Episodes / Tutorials Grid ────────────────────────────── */}
        <section>
          <div className="mb-6 md:flex items-center justify-between">
            <div>
              <h3 className="agamas-inner-card-title">
                All Video Guides
              </h3>
              {hasTutorials && (
                <p className="text-sm text-[#705054] mt-0.5">
                  {tutorials.length} guide{tutorials.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="aspect-video h-64 w-full" />
              ))}
            </div>
          ) : !hasTutorials ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
              {tutorials.map((tutorial) => (
                <VideoCard
                  key={tutorial.id}
                  video={tutorial}
                  active={selectedTutorial?.id === tutorial.id}
                  onClick={() => handleSelectTutorial(tutorial)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
