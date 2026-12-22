import { Link } from "react-router-dom";
import "./LandingSections.css";

const VisionMissionSection = () => {
  return (
    <div className="agamas-study">
      <section id="mission" aria-labelledby="purpose-title">
        <div className="purpose-label">Vision &amp; Mission</div>
        <h2 id="purpose-title">
          Why we built <span>this library</span>
        </h2>
        <p className="purpose-intro">
          Sunyatee International Foundation brings the Agamas online for readers
          who want to study the Buddha’s early teachings.
        </p>

        <div className="principles">
          <article className="alive" style={{ "--order": 0 }}>
            <div className="mark">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <g className="sun">
                  <path d="M19 35a13 13 0 0 1 26 0" />
                  <path
                    className="rays"
                    d="M32 8v8M13 16l6 6m32-6-6 6M6 26l7 3m45-3-7 3"
                  />
                </g>
                <path d="M6 35h52M11 42h42M19 49h26M27 56h10" />
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              We envision a world where anyone can read the Agamas in a language
              they understand.
            </p>
          </article>

          <article className="alive" style={{ "--order": 1 }}>
            <div className="mark">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <g className="pages">
                  <path d="M32 49Q20 42 6 45V16q14-3 26 5ZM12 23q7-1 14 3m-14 4q7-1 14 3m-14 4q7-1 14 3" />
                </g>
                <g className="pages">
                  <path d="M32 49Q44 42 58 45V16q-14-3-26 5ZM38 26q7-4 14-3m-14 10q7-4 14-3m-14 10q7-4 14-3" />
                </g>
                <path d="M32 21v28M22 53h20" />
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              We preserve source texts, translate them into clear language, and
              share each discourse freely in the reading room.
            </p>
          </article>

          <article className="alive" style={{ "--order": 2 }}>
            <div className="mark">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path
                  className="petal"
                  d="M32 49Q10 49 8 18q9 2 15 10M12 34 3 31q4 21 29 18"
                />
                <path
                  className="petal"
                  style={{ "--turn": "-32deg" }}
                  d="M32 49Q54 49 56 18q-9 2-15 10M52 34l9-3q-4 21-29 18"
                />
                <path d="M32 49Q12 32 32 8q20 24 0 41ZM32 49V28M20 55h24" />
              </svg>
            </div>
            <h3>Why It Matters</h3>
            <p>
              Readers can revisit a passage, compare related teachings, and
              bring their questions to a study group.
            </p>
          </article>
        </div>

        <Link className="learn" to="/agama-sutras">
          Explore the Chapters{" "}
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

export default VisionMissionSection;
