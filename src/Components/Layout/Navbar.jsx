import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "../../assets/agamas-logo.webp";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "../AuthModal";
import { scrollToSectionById } from "../../utils/scrollToSection";

const NAV_LINKS = [
  { label: "Home", type: "hash", id: "top" },
  { label: "Sutras", type: "hash", id: "library" },
  { label: "Reading Room", type: "hash", id: "reading-room" },
  { label: "Videos", type: "route", to: "/video" },
  {
    label: "About",
    type: "dropdown",
    items: [
      { label: "About Us", type: "route", to: "/about-us" },
      { label: "Vision & Mission", type: "hash", id: "mission" },
      { label: "Leadership", type: "hash", id: "teachers" },
    ],
  },
  { label: "Features", type: "route", to: "/features" },
  { label: "Help", type: "route", to: "/tutorials" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [surface, setSurface] = useState("");
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const dropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);

  const { user: currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setAvatarError(false);
    if (!currentUser) setProfileOpen(false);
  }, [currentUser, currentUser?.photoURL]);

  const profileName =
    currentUser?.name || currentUser?.displayName || currentUser?.email || "Reader";
  const profileEmail = currentUser?.email || "";
  const profileInitial = profileName.trim().charAt(0).toUpperCase() || "R";
  const profilePhoto = !avatarError ? currentUser?.photoURL : "";

  useEffect(() => {
    const trackHeader = () => {
      const header = headerRef.current;
      if (!header) return;
      const navH = header.offsetHeight + 1;
      const isHome = location.pathname === "/";

      if (!isHome) {
        setSurface("over-about");
        return;
      }

      const libraryEl = document.getElementById("library");
      const talksEl = document.getElementById("talks");
      const teachersEl = document.getElementById("teachers");
      const missionEl = document.getElementById("mission");
      const faqEl = document.getElementById("faq");
      const contactEl = document.getElementById("contact");

      const topOf = (el) => (el ? el.getBoundingClientRect().top : Infinity);
      const bottomOf = (el) => (el ? el.getBoundingClientRect().bottom : -Infinity);
      const isOver = (el) => el && topOf(el) <= navH && bottomOf(el) > navH;

      if (isOver(missionEl) || isOver(teachersEl) || isOver(contactEl)) {
        setSurface("dark-surface");
      } else if (faqEl && topOf(faqEl) <= navH) {
        setSurface("over-faq");
      } else if (talksEl && topOf(talksEl) <= navH) {
        setSurface("over-media");
      } else if (libraryEl && topOf(libraryEl) <= navH) {
        setSurface("over-library");
      } else {
        setSurface("");
      }
    };

    trackHeader();
    window.addEventListener("scroll", trackHeader, { passive: true });
    window.addEventListener("resize", trackHeader, { passive: true });
    return () => {
      window.removeEventListener("scroll", trackHeader);
      window.removeEventListener("resize", trackHeader);
    };
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (aboutOpen) setAboutOpen(false);
        if (profileOpen) setProfileOpen(false);
        if (menuOpen) {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }
      }
    };
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const mq = window.matchMedia("(min-width: 1021px)");
    const onMqChange = (e) => {
      if (e.matches) {
        setMenuOpen(false);
        setMobileAboutOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onMqChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onMqChange);
    };
  }, [menuOpen, aboutOpen, profileOpen]);

  const handleHashClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setAboutOpen(false);
    setProfileOpen(false);
    setMobileAboutOpen(false);
    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    } else if (id === "library") {
      const event = new CustomEvent("agamas:go-library");
      window.dispatchEvent(event);
    } else {
      scrollToSectionById(id);
      window.history.replaceState(null, "", `/#${id}`);
    }
  };

  const handleRouteClick = () => {
    setMenuOpen(false);
    setAboutOpen(false);
    setProfileOpen(false);
    setMobileAboutOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleAuthClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    setAboutOpen(false);
    if (currentUser) {
      setProfileOpen((prev) => !prev);
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleProfileNavigate = () => {
    setProfileOpen(false);
    setMenuOpen(false);
    navigate("/profile");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleLogoutClick = async () => {
    setProfileOpen(false);
    setMenuOpen(false);
    await logout();
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`ag-header${surface ? ` ${surface}` : ""}`}
        id="header"
      >
        <nav className="ag-nav" aria-label="Main navigation">
          <Link
            className="ag-brand"
            to="/"
            onClick={(e) => handleHashClick(e, "top")}
            aria-label="The Agamas home"
          >
            <img
              className="ag-brand-logo"
              src={logo}
              alt="The Agamas Logo"
              width="43"
              height="43"
            />
            <span className="ag-brand-wordmark">
              <span>The </span>
              <span className="ag-brand-wordmark-name">Agamas</span>
            </span>
          </Link>

          <div className="ag-navlinks">
            {NAV_LINKS.map((item) => {
              if (item.type === "dropdown") {
                const isAboutRoute = item.items.some(
                  (sub) => sub.type === "route" && location.pathname === sub.to
                );
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className={`ag-nav-dropdown${aboutOpen ? " open" : ""}`}
                    onMouseEnter={() => setAboutOpen(true)}
                    onMouseLeave={() => setAboutOpen(false)}
                  >
                    <button
                      type="button"
                      className={`ag-nav-dropdown-trigger${isAboutRoute ? " active" : ""}`}
                      aria-expanded={aboutOpen}
                      aria-haspopup="true"
                      onClick={() => setAboutOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={15}
                        className="ag-nav-chevron"
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className="ag-nav-dropdown-menu"
                      role="menu"
                      aria-label="About menu"
                    >
                      {item.items.map((sub) =>
                        sub.type === "route" ? (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            role="menuitem"
                            onClick={handleRouteClick}
                            className={`ag-nav-dropdown-item${location.pathname === sub.to ? " active" : ""
                              }`}
                          >
                            {sub.label}
                          </Link>
                        ) : (
                          <a
                            key={sub.label}
                            href={`/#${sub.id}`}
                            role="menuitem"
                            onClick={(e) => handleHashClick(e, sub.id)}
                            className="ag-nav-dropdown-item"
                          >
                            {sub.label}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                );
              }

              return item.type === "route" ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={handleRouteClick}
                  className={location.pathname === item.to ? "active" : undefined}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={`/#${item.id}`}
                  onClick={(e) => handleHashClick(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="ag-nav-actions">
            {currentUser ? (
              <div ref={profileDropdownRef} className="ag-nav-profile-wrap">
                <button
                  type="button"
                  className="ag-nav-profile-btn"
                  onClick={handleAuthClick}
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                  aria-haspopup="true"
                  title={profileName}
                >
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt={profileName}
                      className="ag-nav-profile-img"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <span className="ag-nav-profile-initial" aria-hidden="true">
                      {profileInitial}
                    </span>
                  )}
                </button>

                {profileOpen && (
                  <div
                    className="ag-nav-profile-menu"
                    role="menu"
                    aria-label="Profile menu"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      className="ag-nav-profile-header"
                      onClick={handleProfileNavigate}
                    >
                      <span className="ag-nav-profile-name">{profileName}</span>
                      {profileEmail && (
                        <span className="ag-nav-profile-email">{profileEmail}</span>
                      )}
                    </button>

                    <div className="ag-nav-profile-divider" />

                    <button
                      type="button"
                      role="menuitem"
                      className="ag-nav-profile-logout"
                      onClick={handleLogoutClick}
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="ag-nav-sign-in"
                onClick={handleAuthClick}
              >
                Sign In
              </button>
            )}

            <a
              className="ag-btn-primary"
              href="/#library"
              onClick={(e) => handleHashClick(e, "library")}
            >
              <span>Start Reading</span>
              <ArrowRight className="ag-action-arrow" aria-hidden="true" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="ag-menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Menu size={21} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <nav
        className={`ag-mobile-nav${menuOpen ? " open" : ""}`}
        id="mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((item) => {
          if (item.type === "dropdown") {
            return (
              <div key={item.label} className="ag-mobile-dropdown">
                <button
                  type="button"
                  className={`ag-mobile-dropdown-trigger${mobileAboutOpen ? " open" : ""
                    }`}
                  aria-expanded={mobileAboutOpen}
                  onClick={() => setMobileAboutOpen((prev) => !prev)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={18}
                    className="ag-mobile-chevron"
                    aria-hidden="true"
                  />
                </button>
                {mobileAboutOpen && (
                  <div className="ag-mobile-submenu">
                    {item.items.map((sub) =>
                      sub.type === "route" ? (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          onClick={handleRouteClick}
                        >
                          {sub.label}
                        </Link>
                      ) : (
                        <a
                          key={sub.label}
                          href={`/#${sub.id}`}
                          onClick={(e) => handleHashClick(e, sub.id)}
                        >
                          {sub.label}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          }

          return item.type === "route" ? (
            <Link key={item.label} to={item.to} onClick={handleRouteClick}>
              {item.label}
            </Link>
          ) : (
            <a
              key={item.label}
              href={`/#${item.id}`}
              onClick={(e) => handleHashClick(e, item.id)}
            >
              {item.label}
            </a>
          );
        })}

        <a
          href="/#library"
          className="ag-btn-primary"
          onClick={(e) => handleHashClick(e, "library")}
        >
          <span>Start Reading</span>
          <ArrowRight className="ag-action-arrow" aria-hidden="true" />
        </a>
      </nav>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
}
