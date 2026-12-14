import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/favicon.webp";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLinkClick = (path) => {
    if (location.pathname === "/") {
      const sectionId = path.substring(2);
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.location.hash = sectionId;
    } else {
      navigate({ pathname: "/", hash: path.substring(1) });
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
                  href="https://theagamas.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                >
                  Sunyatee International Foundation ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>
            © 2026 The Agamas · Sunyatee International Foundation · Free &amp;
            Open Access
          </p>
          <p>Designed for clarity, calm, and enduring wisdom</p>
        </div>
      </div>
    </footer>
  );
}
