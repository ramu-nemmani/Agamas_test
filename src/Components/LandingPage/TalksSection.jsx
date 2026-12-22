import { useRef } from "react";
import { Link } from "react-router-dom";
import talk1Thumb from "../../assets/talk1-thumb.jpg";
import talk2Thumb from "../../assets/talk2-thumb.jpg";
import talk3Thumb from "../../assets/talk3-thumb.jpg";
import "./LandingSections.css";

const FALLBACK_THUMBS = [talk1Thumb, talk2Thumb, talk3Thumb];
const DEVANAGARI_RE = /[\u0900-\u097F]/;

const TalksSection = ({ talks = [], talksLoading = false, formatDuration }) => {
  const railRef = useRef(null);

  const handleRailKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.children);
    const currentIndex = cards.indexOf(document.activeElement);
    if (currentIndex === -1) return;
    const next = cards[currentIndex + (e.key === "ArrowLeft" ? -1 : 1)];
    if (next) {
      e.preventDefault();
      next.focus();
      next.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  };

  return (
    <div className="agamas-study">
      <section id="talks" aria-labelledby="media-title">
        <div className="media-head">
          <div>
            <div className="kicker">Recorded Discourses</div>
            <h2 id="media-title">
              Studying <span>the Agamas</span>
            </h2>
            <p>
              Watch guided readings of the Ekotara Agama in Hindi and English.
            </p>
          </div>
        </div>

        {talksLoading ? (
          <div className="sessions">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="session animate-pulse">
                <div
                  className="poster"
                  style={{ backgroundColor: "rgba(255, 250, 245, 0.1)" }}
                />
                <div className="text">
                  <div className="details">
                    <span>Loading...</span>
                  </div>
                  <h3>Loading discourse...</h3>
                </div>
              </div>
            ))}
          </div>
        ) : talks.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "48px 16px",
              color: "var(--mist)",
            }}
          >
            <p>Talks &amp; videos will appear here soon.</p>
          </div>
        ) : (
          <div
            className="sessions"
            ref={railRef}
            onKeyDown={handleRailKeyDown}
          >
            {talks.map(
              (
                { id, title, description, thumbnailImg, position, category, duration },
                idx
              ) => {
                const indexLabel = String(idx + 1).padStart(2, "0");
                const categoryLabel = category || "Discourse";
                const durationLabel =
                  duration && formatDuration ? formatDuration(duration) : "";
                const titleLang = DEVANAGARI_RE.test(title || "") ? "hi" : "en";
                const descLang = DEVANAGARI_RE.test(description || "")
                  ? "hi"
                  : "en";
                const thumbSrc = FALLBACK_THUMBS[idx] || thumbnailImg;

                return (
                  <Link
                    key={id ?? idx}
                    className="session"
                    to={`/video?id=${position}`}
                    aria-label={title || "Watch discourse"}
                  >
                    <span className="poster" aria-hidden="true">
                      {thumbSrc && (
                        <img
                          src={thumbSrc}
                          alt={title || "Video discourse"}
                          loading="lazy"
                        />
                      )}
                    </span>
                    <div className="text">
                      <div className="details">
                        <span>
                          {indexLabel} &nbsp; / &nbsp; {categoryLabel}
                        </span>
                        {durationLabel ? (
                          <time>{durationLabel}</time>
                        ) : (
                          <span>Video</span>
                        )}
                      </div>
                      <h3 lang={titleLang}>{title}</h3>
                      {description && <p lang={descLang}>{description}</p>}
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        )}

        <Link className="browse" to="/video">
          View All Talks{" "}
          <svg
            className="action-arrow"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M4.5 12h14.75m-6-6 6 6-6 6" />
          </svg>
        </Link>
      </section>
    </div>
  );
};

export default TalksSection;
