import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/favicon.webp";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";
import { ChevronDown, Video } from "lucide-react";
import { scrollToSectionById } from "../utils/scrollToSection";

function MobileDropdown({ link, isActive, handleHashLinkClick, setMenuOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-[#5F6F87] hover:bg-slate-200/40 hover:text-[#CD5C3D] rounded-lg transition"
      >
        {link.label}
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="flex flex-col gap-1 mt-1 pl-4">
          {link.dropdown.map((subItem) => (
            <Link
              key={subItem.to}
              to={subItem.to}
              onClick={subItem.to.startsWith("/#") ? (e) => {
                setMenuOpen(false);
                e.preventDefault();
                handleHashLinkClick(subItem.to);
              } : () => setMenuOpen(false)}
              className={`block px-4 py-2 text-sm font-medium rounded-lg transition ${isActive(subItem.to) ? "text-[#111B33] bg-slate-200/40" : "text-[#5F6F87] hover:bg-slate-200/40 hover:text-[#CD5C3D]"
                }`}
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { label: "Start Here", to: "/#start-here" },
    { label: "Reading Room", to: "/#reading-room" },
    { label: "Talks", to: "/#talks" },
    { label: "Mission", to: "/#mission" },
    { label: "Teachers", to: "/#teachers" },
    { label: "FAQ", to: "/#faq" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/" && location.hash !== "#chapters";
    }
    return location.pathname.startsWith(path);
  };

  const handleHashLinkClick = (path) => {
    const sectionId = path.substring(2); // strip "/#"
    if (location.pathname === "/") {
      scrollToSectionById(sectionId);
      window.history.replaceState(null, "", `/#${sectionId}`);
    } else {
      navigate({ pathname: "/", hash: `#${sectionId}` });
    }
  };

  return (
    <header className="sticky top-0 z-[60] bg-cream/85 backdrop-blur-md border-b border-hairline/80 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto py-3.5 flex items-center justify-between">
        {/* Brand Mark (Existing Agamas Logo & Title) */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 flex-shrink-0 group focus:outline-none"
        >
          <img
            src={logo}
            className="h-9 sm:h-11 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-200"
            alt="The Agamas Logo"
          />
          <div>
            <span className="font-serif text-xl font-medium tracking-tight text-ink block leading-none">
              The <span className="text-terracotta">Agamas</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted font-medium">
              A Translation As It Is
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 font-sans text-sm font-medium text-muted" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={(e) => {
                if (link.to.startsWith("/#")) {
                  e.preventDefault();
                  handleHashLinkClick(link.to);
                }
              }}
              className={`hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70 focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-md px-1 -mx-1 ${
                location.pathname === "/" && location.hash === link.to.substring(1)
                  ? "text-ink"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4 font-sans">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center justify-center w-[36px] h-[36px] min-w-[36px] min-h-[36px] rounded-full bg-amber-100 text-terracotta hover:bg-amber-200 focus:outline-none transition-colors font-bold text-base uppercase overflow-hidden cursor-pointer"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.name || "Profile"} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-bold">
                    {user.name ? user.name.charAt(0) : user.email?.charAt(0) || "?"}
                  </span>
                )}
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-cream/95 backdrop-blur border border-hairline rounded-xl shadow-lg flex flex-col py-2 z-50">
                  <Link
                    to="/profile"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="block px-4 py-3 border-b border-hairline mb-1 hover:bg-terracotta/10 transition"
                  >
                    <p className="text-sm font-medium text-ink truncate">
                      {user.name || "Reader"}
                    </p>
                    <p className="text-xs text-muted truncate mt-0.5">
                      {user.email}
                    </p>
                  </Link>
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    Log Out
                  </button>
                </div>
              )}

              {profileDropdownOpen && (
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setProfileDropdownOpen(false)}
                />
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="text-sm font-medium text-muted hover:text-ink transition-colors px-3 py-2 rounded-full cursor-pointer"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => handleHashLinkClick("/#reading-room")}
            className="text-sm font-semibold bg-terracotta text-white hover:bg-terracottaDark transition-colors px-5 py-2.5 rounded-full shadow-sm cursor-pointer"
          >
            Start Reading
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-ink hover:text-terracotta transition-colors rounded-lg cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-hairline bg-cream px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-2.5 text-base font-medium text-muted">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => {
                  setMenuOpen(false);
                  if (link.to.startsWith("/#")) {
                    e.preventDefault();
                    handleHashLinkClick(link.to);
                  }
                }}
                className="py-1.5 hover:text-ink transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-hairline flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleHashLinkClick("/#reading-room");
              }}
              className="flex-1 text-center text-sm font-semibold bg-terracotta text-white hover:bg-terracottaDark transition-colors px-4 py-3 rounded-full cursor-pointer"
            >
              Start Reading
            </button>
            {user ? (
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-sm font-semibold border border-hairline bg-white text-ink hover:border-ink transition-colors px-4 py-3 rounded-full"
              >
                Profile
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthModalOpen(true);
                }}
                className="flex-1 text-center text-sm font-semibold border border-hairline bg-white text-ink hover:border-ink transition-colors px-4 py-3 rounded-full cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => setAuthModalOpen(false)}
      />
    </header>
  );
}

export default Navbar;
