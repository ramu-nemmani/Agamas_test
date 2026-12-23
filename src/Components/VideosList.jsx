import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { ArrowLeft, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { dbVideos } from "../firebase";
import "./LandingPage/InnerPages.css";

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
    <h3 className="agamas-inner-card-title text-xl">No videos yet</h3>
    <p className="agamas-inner-card-body mt-1 max-w-sm text-sm">
      Episodes will appear here as soon as they're published.
    </p>
  </div>
);

/* ── Episode Badge ─────────────────────────────────────────────────── */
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
          src={video.thumbnailImg}
          alt={video.title || "Play"}
          className="aspect-video w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Play overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <div className="rounded-full bg-[#ff99d3] p-3 text-[#3d0012]">
            <Play className="h-5 w-5 fill-current" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 bg-transparent p-4">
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
          <p className="line-clamp-2 text-sm text-[#2a0d10]/75 leading-relaxed">
            {video.description}
          </p>
        )}
      </div>
    </button>
  );
};

/* ── Episodes Grid ─────────────────────────────────────────────────── */
const VideoRow = ({ videos, setSelectedVideo, selectedVideo }) => {
  const scroller = useRef(null);
  const handleSelectVideo = (video) => {
    setSelectedVideo(video);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handler = (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const idx = videos.findIndex((v) => v.id === selectedVideo?.id);
      if (idx === -1) return;
      if (e.key === "ArrowRight" && idx < videos.length - 1)
        setSelectedVideo(videos[idx + 1]);
      if (e.key === "ArrowLeft" && idx > 0) setSelectedVideo(videos[idx - 1]);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [videos, selectedVideo, setSelectedVideo]);

  return (
    <div
      ref={scroller}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4"
    >
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          active={selectedVideo?.id === video.id}
          onClick={() => handleSelectVideo(video)}
        />
      ))}
    </div>
  );
};

/* ── Main Page ─────────────────────────────────────────────────────── */
export default function VideosListPage() {
  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(undefined);
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("id");
  const currentQueryId = searchParams.get("id");

  useEffect(() => {
    async function fetchVideos() {
      setLoading(true);
      setError("");
      try {
        const snapshot = await getDocs(
          query(
            collection(dbVideos, "videos"),
            where("seasonId", "==", "KqFUsBbdmHCcXuLIdiid"),
            orderBy("position", "asc"),
          ),
        );
        const vids = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setVideos(vids);
        const initialVideo =
          vids.find((v) => String(v.position) === String(requestedId)) ||
          vids.find((v) => String(v.id) === String(requestedId)) ||
          vids[0];
        setSelectedVideo(initialVideo);
      } catch (e) {
        setError("Failed to load videos. Please try again.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  const getVideoLanguage = (video) => {
    if (!video?.language) return "Unknown";
    const lang = video.language.toLowerCase();
    return lang.charAt(0).toUpperCase() + lang.slice(1);
  };

  const languageOptions = Array.from(
    new Set(videos.map((video) => getVideoLanguage(video)).filter(Boolean)),
  );

  const filteredVideos =
    selectedLanguage === "all"
      ? videos
      : videos.filter((video) => getVideoLanguage(video) === selectedLanguage);

  useEffect(() => {
    if (!filteredVideos.length) {
      setSelectedVideo(undefined);
      return;
    }
    if (
      selectedVideo &&
      filteredVideos.some((video) => video.id === selectedVideo.id)
    ) {
      return;
    }
    const nextSelected =
      filteredVideos.find((v) => String(v.position) === String(requestedId)) ||
      filteredVideos.find((v) => String(v.id) === String(requestedId)) ||
      filteredVideos[0];
    setSelectedVideo(nextSelected);
  }, [filteredVideos, selectedVideo, requestedId]);

  useEffect(() => {
    if (!selectedVideo) return;
    const selectedId = String(selectedVideo.position ?? selectedVideo.id);
    if (currentQueryId === selectedId) return;
    setSearchParams({ id: selectedId }, { replace: true });
  }, [selectedVideo, currentQueryId, setSearchParams]);

  const hasVideos = filteredVideos && filteredVideos.length > 0;

  return (
    <div className="agamas-inner-page">
      <div className="agamas-inner-wrap">
        <Link to="/" className="agamas-inner-back">
          <ArrowLeft size={15} strokeWidth={1.8} />
          Back to Home
        </Link>

        {/* ── Page Header ────────────────────────────────────────────── */}
        <section className="text-center max-w-3xl mx-auto mb-12">
          <div className="agamas-inner-eyebrow">Media Library</div>
          <h1 className="agamas-inner-title">
            Video <span>Episodes</span>
          </h1>
          <p className="agamas-inner-subtitle">
            Curated teachings — watch and explore episodes.
          </p>
        </section>

        {/* ── Player + Meta ───────────────────────────────────────── */}
        <section className="items-start gap-6 mb-12">
          <div>
            <div className="relative overflow-hidden rounded-2xl border-0 bg-[#2a0d10]">
              {loading && (
                <Skeleton className="aspect-video w-full rounded-none bg-[#491827]" />
              )}
              {!loading && hasVideos && (
                <video
                  key={selectedVideo?.id}
                  className="aspect-video h-full w-full object-cover"
                  src={selectedVideo?.videoURL}
                  controls
                  muted
                  loop
                  playsInline
                />
              )}
              {!loading && !hasVideos && (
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
              ) : hasVideos ? (
                <>
                  <h2 className="agamas-inner-card-title">
                    {selectedVideo?.title}
                  </h2>
                  {selectedVideo?.description && (
                    <p className="agamas-inner-card-body mt-2">
                      {selectedVideo.description}
                    </p>
                  )}
                </>
              ) : null}
            </div>
          </div>
        </section>

        {/* ── Episodes ────────────────────────────────────────────── */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="agamas-inner-card-title">All Episodes</h3>
              {hasVideos && (
                <p className="text-sm text-[#705054] mt-0.5">
                  {filteredVideos.length} episode
                  {filteredVideos.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <label
                htmlFor="video-language-filter"
                className="text-xs uppercase tracking-[0.14em] text-[#63001e]/75"
              >
                Language
              </label>
              <div className="relative">
                <select
                  id="video-language-filter"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="appearance-none rounded-full border border-[#e4d5ca] bg-[#fffdf9] px-4 py-2 pr-9 text-sm text-[#2a0d10] outline-none transition focus:border-[#63001e] cursor-pointer"
                >
                  <option value="all">All Languages</option>
                  {languageOptions.map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#63001e] text-[10px]">
                  ▼
                </span>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border-0 bg-[#fffdf9]"
                >
                  <Skeleton className="aspect-video w-full rounded-none" />
                  <div className="space-y-2 p-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : hasVideos ? (
            <VideoRow
              videos={filteredVideos}
              setSelectedVideo={setSelectedVideo}
              selectedVideo={selectedVideo}
            />
          ) : (
            <EmptyState />
          )}
        </section>
      </div>

      {/* Error toast */}
      {error && (
        <div className="fixed bottom-6 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 rounded-xl border border-[#63001e]/20 bg-[#f7dee3] px-4 py-3 text-[#63001e] text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
