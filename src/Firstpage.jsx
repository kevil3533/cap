import React from "react";
import "./App.css";
import heroImg from "./Image/1.avif";

export default function Firstpage() {
  return (
    <section className="hero-section">
      <div
        className="hero-container"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-content">
          <h1 className="hero-title">ALWAYS BE<br/>ORIGINAL</h1>
          <p className="hero-subtitle">NEW ARRIVALS ARE HERE</p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </div>
    </section>
  );
}
