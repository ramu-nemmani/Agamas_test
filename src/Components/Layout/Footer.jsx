import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/agamas-logo.webp";
import { scrollToSectionById } from "../../utils/scrollToSection";
import "./Footer.css";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLinkClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    } else if (id === "library") {
      window.dispatchEvent(new CustomEvent("agamas:go-library"));
    } else {
      scrollToSectionById(id);
      window.history.replaceState(null, "", `/#${id}`);
    }
  };

  return (
    <footer id="site-footer" className="ag-site-footer">
      <div className="foot-main">
        <div className="foot-intro">
          <Link
            className="brand foot-logo"
            to="/"
            onClick={(e) => handleHashLinkClick(e, "top")}
            aria-label="The Agamas home"
          >
            <img
              className="brand-logo"
              src={logo}
              alt="The Agamas Logo"
              width="43"
              height="43"
            />
            <span className="brand-wordmark">
              <span>The </span>
              <span className="brand-wordmark-name">Agamas</span>
            </span>
          </Link>
          <p>
            A Translation As It Is. Preserving, translating, and freely sharing
            classical Buddhist scriptures through Sunyatee International
            Foundation.
          </p>
          <div className="foot-links">
            <a
              href="https://www.instagram.com/sunyatee/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/dxnsunya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@sunyastudios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/sunyatee/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Quick Links">
          <h2>Quick Links</h2>
          <a href="/#top" onClick={(e) => handleHashLinkClick(e, "top")}>
            Home
          </a>
          <a href="/#mission" onClick={(e) => handleHashLinkClick(e, "mission")}>
            Vision &amp; Mission
          </a>
          <a href="/#teachers" onClick={(e) => handleHashLinkClick(e, "teachers")}>
            Leadership
          </a>
          <a href="/#readers" onClick={(e) => handleHashLinkClick(e, "readers")}>
            Testimonials
          </a>
        </nav>

        <nav aria-label="Explore">
          <h2>Explore</h2>
          <a href="/#library" onClick={(e) => handleHashLinkClick(e, "library")}>
            Sutras
          </a>
          <a href="/#reading-room" onClick={(e) => handleHashLinkClick(e, "reading-room")}>
            Reading Room
          </a>
          <Link to="/video" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            Videos
          </Link>
          <Link to="/features" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            Features
          </Link>
          <Link to="/about-us" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            About Us
          </Link>
        </nav>

        <nav aria-label="Foundation">
          <h2>Foundation</h2>
          <a href="/#faq" onClick={(e) => handleHashLinkClick(e, "faq")}>
            FAQ
          </a>
          <Link to="/tutorials" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            Help
          </Link>
          <Link to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            Contact Us
          </Link>
          <a
            href="https://www.sifworld.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SIF Website
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </nav>
      </div>

      <div className="foot-base">
        <div className="foot-rights">
          <span>© 2026 The Agamas. All rights reserved.</span>
          <Link to="/version-history" className="foot-version">
            v1.6.1
          </Link>
        </div>
        <div className="foot-credit">
          Developed by <br />
          <span>Sunyatee International Foundation</span>
        </div>
      </div>
    </footer>
  );
}
