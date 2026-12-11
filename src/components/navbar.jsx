import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import "../styles/navbar.css";
import { useContent } from "../content-store";
import { navigateWithTransition } from "../navigation";

const isInternalRoute = (href = "") => href.startsWith("/");

const Navbar = ({
  brand = "V. EARL",
  brandHref = "/",
  links = [],
  activeLabel = "",
  showResume = true,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { content } = useContent();
  const resumeUrl = content.profile.resumeUrl;
  const hasLinks = Array.isArray(links) && links.length > 0;

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);
  const handleInternalLink = (event, href) => {
    closeMenu();
    if (href === "/") navigateWithTransition(event, href);
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <nav id="main-nav" className="shared-navbar">
      <div className="shared-navbar__inner">
        {isInternalRoute(brandHref) ? (
          <Link className="shared-navbar__brand" to={brandHref} onClick={(event) => handleInternalLink(event, brandHref)}>
            {brand}
          </Link>
        ) : (
          <a className="shared-navbar__brand" href={brandHref} onClick={closeMenu}>
            {brand}
          </a>
        )}

        {/* Desktop links */}
        {hasLinks && (
          <div className="shared-navbar__links" aria-label="Primary navigation">
            {links.map((link) =>
              isInternalRoute(link.href) ? (
                <Link
                  key={`${link.label}-${link.href}`}
                  to={link.href}
                  className={activeLabel === link.label ? "is-active" : ""}
                  onClick={(event) => handleInternalLink(event, link.href)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className={activeLabel === link.label ? "is-active" : ""}
                >
                  {link.label}
                </a>
              )
            )}
          </div>
        )}

        {showResume && resumeUrl && (
          <a className="shared-navbar__resume" href={resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
        )}

        {/* Mobile toggle button */}
        {hasLinks && (
          <button
            type="button"
            className="shared-navbar__mobile"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="shared-navbar-mobile-menu"
            onClick={toggleMenu}
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        )}
      </div>

      {/* Mobile menu overlay — portaled to <body> so the navbar's backdrop-filter
          doesn't become its positioning containing block and collapse it to 64px */}
      {hasLinks && menuOpen && createPortal(
        <div id="shared-navbar-mobile-menu" className="shared-navbar__mobile-menu">
          <div className="shared-navbar__mobile-links">
            {links.map((link) =>
              isInternalRoute(link.href) ? (
                <Link
                  key={`${link.label}-${link.href}`}
                  to={link.href}
                  className={activeLabel === link.label ? "is-active" : ""}
                  onClick={(event) => handleInternalLink(event, link.href)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className={activeLabel === link.label ? "is-active" : ""}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              )
            )}
            {showResume && resumeUrl && (
              <a className="shared-navbar__mobile-resume" href={resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
                Resume
              </a>
            )}
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
};

export default Navbar;