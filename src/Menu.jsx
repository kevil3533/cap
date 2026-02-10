import React, { useState } from "react";
import "./App.css";

export default function Menu({ closeMenu }) {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav className="menu-bar">
      <ul className="menu-list">

        <li
          onMouseEnter={() => setOpenMenu("shop")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="menu-link">Shop</span>
          {openMenu === "shop" && (
            <div className="dropdown">
              <span>All Products</span>
              <span>New Arrivals</span>
              <span>Best Sellers</span>
            </div>
          )}
        </li>

        <li
          onMouseEnter={() => setOpenMenu("caps")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="menu-link">Caps</span>
          {openMenu === "caps" && (
            <div className="dropdown">
              <span>Snapback</span>
              <span>Trucker</span>
              <span>Dad Hats</span>
            </div>
          )}
        </li>

        <li
          onMouseEnter={() => setOpenMenu("collection")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="menu-link">Collection</span>
          {openMenu === "collection" && (
            <div className="dropdown">
              <span>Summer 2025</span>
              <span>Limited Edition</span>
              <span>Street Wear</span>
            </div>
          )}
        </li>

        <li onClick={closeMenu}>
          <span className="menu-link">About</span>
        </li>

      </ul>
    </nav>
  );
}
