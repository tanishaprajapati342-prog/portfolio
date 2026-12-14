import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { Link, animateScroll } from "react-scroll";

const links = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "contact", label: "Contact" },
  { to: "skill", label: "Skills" },
  { to: "project", label: "Projects" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll pe header thoda opaque
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc dabane ya screen badi hone pe menu band
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div
        className="logo"
        onClick={() => {
          setOpen(false);
          animateScroll.scrollToTop({ duration: 500, smooth: true });
        }}
      >
        Portfolio
      </div>

      <button
        className={`menu-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            spy={true}
            smooth={true}
            duration={500}
            offset={-80}
            activeClass="active"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;