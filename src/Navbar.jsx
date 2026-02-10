import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const goHomeSection = (id) => {
    navigate("/");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="header navbar">
        <div className="raw-navbar">

          {/* LOGO */}
          <div className="raw-left">
            <h1 className="raw-logo">
              RAW <span className="etc">ETC</span>
            </h1>
          </div>

          {/* CENTER LINKS (DESKTOP) */}
          <nav className="nav-links">
            <span className="nav-link" onClick={() => goHomeSection("shop")}>Shop</span>
            <span className="nav-link" onClick={() => goHomeSection("shop")}>Caps</span>
            <span className="nav-link" onClick={() => goHomeSection("shop")}>Collections</span>
            <span className="nav-link" onClick={() => goHomeSection("about")}>About</span>
          </nav>

          {/* RIGHT */}
          <div className="nav-actions">
            <div className="nav-icon">🔍</div>

            <div className="nav-icon cart">
              🛒 <span className="cart-count">0</span>
            </div>

            <Link to="/login" className="action login">
              Login
            </Link>

            {/* HAMBURGER */}
            <div className="menu" onClick={() => setMenuOpen(true)}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

        </div>
      </header>

      {/* MENU POPUP */}
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
          <div className="menu-popup" onClick={(e) => e.stopPropagation()}>
            <button className="menu-close" onClick={() => setMenuOpen(false)}>✕</button>

            <span onClick={() => goHomeSection("shop")}>Shop</span>
            <span onClick={() => goHomeSection("shop")}>Caps</span>
            <span onClick={() => goHomeSection("shop")}>Collections</span>
            <span onClick={() => goHomeSection("about")}>About</span>

            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
