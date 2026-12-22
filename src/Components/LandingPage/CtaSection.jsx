import { Link } from "react-router-dom";
import { scrollToSectionById } from "../../utils/scrollToSection";
import "./LandingSections.css";

const CtaSection = () => {
  const handleReturnToLibrary = (e) => {
    e.preventDefault();
    scrollToSectionById("library");
  };

  return (
    <div className="agamas-study">
      <section id="contact" aria-labelledby="contact-title">
        <div className="connect-panel">
          <div>
            <small>Sunyatee International Foundation</small>
            <h2 id="contact-title">
              Have Questions? <span>Connect With Us.</span>
            </h2>
            <p>
              Whether you have a question about a translation, want to suggest a
              study topic, or simply wish to connect with our editorial team,
              we’re here to help.
            </p>
          </div>

          <div className="connect-actions">
            <Link to="/contact">
              <span className="full-label">Contact the Foundation</span>
              <span className="short-label">Contact Us</span>{" "}
              <svg
                className="action-arrow"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M4.5 12h14.75m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <a href="#library" onClick={handleReturnToLibrary}>
              <span className="full-label">Return to Reading Room</span>
              <span className="short-label">Reading Room</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CtaSection;
