import React from "react";
import "./App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2 className="footer-logo">
            RAW<span>ETC</span>
          </h2>

          <p className="footer-text">
            Premium caps & headwear designed for bold, modern lifestyles.
            RAW ETC blends everyday comfort with elevated street style.
          </p>
        </div>

        {/* SHOP */}
        <div className="footer-col">
          <h4 className="footer-title">Shop</h4>
          <ul>
            <li>Baseball Caps</li>
            <li>Bucket Hats</li>
            <li>Ivy Caps</li>
            <li>Winter Caps</li>
            <li>New Arrivals</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-col">
          <h4 className="footer-title">Support</h4>
          <ul>
            <li>Contact Us</li>
            <li>Shipping & Delivery</li>
            <li>Returns & Exchanges</li>
            <li>FAQs</li>
            <li>Size Guide</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <ul>
            <li>About RAW ETC</li>
            <li>Careers</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RAW ETC. All rights reserved.</p>
      </div>
    </footer>
  );
}
