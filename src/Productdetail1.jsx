import React, { useState } from "react";
import "./App.css";

import img1 from "../src/Image/c1.avif";
import img2 from "../src/Image/c1-1.avif";

export default function ProductDetail() {
  const [activeImg, setActiveImg] = useState(img1);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  const addToCart = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <section className="pd-page fade-in">

      {/* BREADCRUMB */}
      <div className="pd-breadcrumb">
        Home / I'm a Product
        <div>
          <span>‹ Prev</span>
          <span>Next ›</span>
        </div>
      </div>

      <div className="pd-container">

        {/* LEFT */}
        <div className="pd-images">
          <img key={activeImg} src={activeImg} className="pd-main-img" />

          <div className="pd-thumbs">
            {[img1, img2].map((img, i) => (
              <img
                key={i}
                src={img}
                className={activeImg === img ? "active" : ""}
                onClick={() => setActiveImg(img)}
              />
            ))}
          </div>

          <p className="pd-desc">
            I'm a product description. I'm a great place to add details like
            sizing, material, and care instructions.
          </p>
        </div>

        {/* RIGHT */}
        <div className="pd-info">
          <h1>I'm a Product</h1>
          <span className="sku">SKU: 0006</span>

          <div className="price">$25.00</div>

          <label>Size *</label>
          <select>
            <option>Select</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
          </select>

          <label>Quantity *</label>
          <div className="qty">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
            <span className="qty-num">{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <button
            className={`add-cart ${loading ? "loading" : ""}`}
            onClick={addToCart}
          >
            {loading ? "Adding..." : "Add to Cart"}
          </button>

          <button className="buy-now">Buy Now</button>

          {/* ACCORDION */}
          <div className="accordion">
            <details open>
              <summary>PRODUCT INFO</summary>
              <p>
                Premium materials, everyday comfort, designed for modern
                streetwear.
              </p>
            </details>

            <details>
              <summary>RETURN & REFUND POLICY</summary>
              <p>Returns accepted within 7 days of delivery.</p>
            </details>

            <details>
              <summary>SHIPPING INFO</summary>
              <p>Shipped within 24–48 hours.</p>
            </details>
          </div>
        </div>

      </div>
    </section>
  );
}
