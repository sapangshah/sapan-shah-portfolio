"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { navItems, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu behaviour: lock page scroll, close on Escape and when resized to desktop.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) closeMenu();
    };

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open, closeMenu]);

  return (
    <header className={`navbar${scrolled || open ? " navbar--solid" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container navbar__inner">
        <a className="brand" href="#home" aria-label={`${profile.name} — back to top`} onClick={() => closeMenu()}>
          <span className="monogram" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand__name">
            {profile.name}
            <span className="brand__dot">.</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  aria-current={active === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--primary btn--sm navbar__resume" href={profile.resumeUrl} download={profile.resumeFileName}>
          Resume
          <DownloadIcon size={15} />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? " mobile-menu--open" : ""}`}>
        <nav aria-label="Mobile">
          <ul className="container">
            {navItems.map((item, index) => (
              <li key={item.id} style={{ "--i": index } as CSSProperties}>
                <a
                  href={`#${item.id}`}
                  className="mobile-menu__link"
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => closeMenu()}
                >
                  <span className="mobile-menu__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
            <li style={{ "--i": navItems.length } as CSSProperties}>
              <a
                className="btn btn--primary mobile-menu__resume"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                onClick={() => closeMenu()}
              >
                Download Resume
                <DownloadIcon size={16} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
