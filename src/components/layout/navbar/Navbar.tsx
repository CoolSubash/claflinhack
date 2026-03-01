// Navbar.tsx
import { useState } from "react";
import "./navbar.css";

type NavItem = {
  label: string;
  href: string;
};

const NAV: NavItem[] = [
  { label: "ABOUT", href: "#about" },
  { label: "PRIZES", href: "#prizes" },
  { label: "SPEAKERS", href: "#speakers" },
  { label: "SCHEDULE", href: "#schedule" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const onNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="container navbarInner">
        {/* Brand */}
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="brandMark" />
          <div className="brandText">
            <div className="brandTitle">HackClaflin</div>
            <div className="brandSub">CLAFIN • HACKATHON</div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="navLinks" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.label}
              className="navLink"
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}

          <button
            className="registerBtn"
            onClick={() => alert("Hook this to your registration link")}
          >
            Register
          </button>
        </nav>

        {/* Mobile button */}
        <button
          className={`hamburger ${open ? "active" : ""}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobileMenu">
          <div className="container mobileMenuInner">
            {NAV.map((item) => (
              <a
                key={item.label}
                className="mobileLink"
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}

            <button
              className="navCta"
              onClick={() => alert("Hook this to your registration link")}
            >
              Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}