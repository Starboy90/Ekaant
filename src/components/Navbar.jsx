import { useState, useEffect } from "react";

export default function Navbar({ nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle menu on mobile
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* ✅ Logo that changes on scroll */}
      <div className="logo">
        {nav?.image && (
          <img
            src={scrolled ? "/images/EKAANT_LOGO.png" : nav.image}
            alt="Ekaant Logo"
          />
        )}
      </div>

      {/* ✅ Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="#hero" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#offers" onClick={() => setMenuOpen(false)}>Amenities</a></li>
        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Photo Gallery</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a></li>
      </ul>

      {/* ✅ Hamburger */}
      <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
