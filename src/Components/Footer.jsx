import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/favicon.webp";
import { scrollToSectionById } from "../utils/scrollToSection";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLinkClick = (path) => {
    const sectionId = path.substring(2);
    if (location.pathname === "/") {
      scrollToSectionById(sectionId);
      window.history.replaceState(null, "", `/#${sectionId}`);
    } else {
      navigate({ pathname: "/", hash: `#${sectionId}` });
    }
  };

  return (
    <footer className="bg-cream border-t border-hairline pt-14 pb-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2.5 mb-3 group"
            >
              <img
                src={logo}
                alt="The Agamas Logo"
                className="w-8 h-8 object-contain rounded-lg"
              />
              <span className="font-serif text-xl font-medium text-ink">
                The <span className="text-terracotta">Agamas</span>
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              A Translation As It Is. Preserving, translating, and freely sharing
              classical Buddhist scriptures through Sunyatee International
              Foundation.
            </p>
            <div className="mt-5 flex items-center gap-3.5 text-muted">
              <a
                href="https://www.instagram.com/sunyatee/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-terracotta transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/dxnsunya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-terracotta transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@sunyastudios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-terracotta transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/sunyatee/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-terracotta transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href="/#start-here"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#start-here");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Start Here
                </a>
              </li>
              <li>
                <a
                  href="/#reading-room"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#reading-room");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Reading Room
                </a>
              </li>
              <li>
                <a
                  href="/#talks"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#talks");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Talks &amp; Videos
                </a>
              </li>
              <li>
                <a
                  href="/#teachers"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#teachers");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Our Teachers
                </a>
              </li>
            </ul>
          </div>

          {/* Foundation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-4">
              Foundation
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href="/#mission"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#mission");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Vision &amp; Mission
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    handleHashLinkClick("/#faq");
                  }}
                  className="hover:text-terracotta transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-terracotta transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="https://www.sifworld.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                >
                  SIF Website ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-3">
            <p>
              © 2026 The Agamas · Sunyatee International Foundation · Free &amp;
              Open Access
            </p>
            <Link
              to="/version-history"
              className="px-2.5 py-1 rounded-full bg-alabaster border border-hairline text-ink/80 hover:text-terracotta hover:border-terracotta/50 font-semibold transition-colors"
            >
              v1.6.1
            </Link>
          </div>
          <p>Designed for clarity, calm, and enduring wisdom</p>
        </div>
      </div>
    </footer>
  );
}
