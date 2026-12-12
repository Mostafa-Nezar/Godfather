import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <header className={`nav ${scrolled ? "fixed" : ""}`}>
        <Link className="brand" to="/" aria-label="The Godfather home">
          <span>THE</span>
          <strong>GODFATHER</strong>
        </Link>

        <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/story">Story</NavLink>
          <NavLink to="/family">Family</NavLink>
          <NavLink to="/legacy">Legacy</NavLink>
          <NavLink to="/sicily">Sicily</NavLink>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>
      <main>{children}</main>
    </>
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className={`reveal ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
