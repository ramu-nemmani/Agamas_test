import { useState } from "react";
import AuthModal from "../AuthModal";
import { scrollToSectionById } from "../../utils/scrollToSection";
import "./LandingSections.css";

const CtaSection = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleSeeHowItWorks = (e) => {
    e.preventDefault();
    scrollToSectionById("reading-room", "smooth");
  };

  const handleSignUpClick = (e) => {
    e.preventDefault();
    setAuthModalOpen(true);
  };

  return (
    <div className="agamas-study">
      <section id="contact" aria-labelledby="contact-title">
        <div className="signup-panel">
          <div className="signup-heading">
            <div className="signup-eyebrow">
              Sunyatee International Foundation
            </div>
            <h2 id="contact-title">
              Make the Agamas part
              <br />
              of your day.
            </h2>
          </div>

          <p>
            Create a free account to read the Agamas at your own pace. Start
            with a short discourse or follow a guided reading.
          </p>

          <div className="signup-links">
            <a href="#signup" onClick={handleSignUpClick}>
              Sign up for free{" "}
              <svg
                className="action-arrow"
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </a>
            <a href="#reading-room" onClick={handleSeeHowItWorks}>
              See how it works
            </a>
          </div>
        </div>
      </section>

      <AuthModal
        isOpen={authModalOpen}
        initialMode="signup"
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => setAuthModalOpen(false)}
      />
    </div>
  );
};

export default CtaSection;
