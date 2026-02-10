import React from "react";
import "./App.css";

export default function AddToCartPopup({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <h2>Added to Cart 🛒</h2>
        <p>Your cap has been successfully added to the cart.</p>

        <button className="popup-btn" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
