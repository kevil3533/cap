import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";
import AddToCartPopup from "./AddToCartPopup";

/* IMAGES */
import hat1 from "./Image/c1.avif";
import hat1Hover from "./Image/c1-1.avif";
import hat2 from "./Image/c2.avif";
import hat2Hover from "./Image/c2-2.avif";
import hat3 from "./Image/c3.avif";
import hat3Hover from "./Image/c3-3.avif";
import hat4 from "./Image/c4.avif";
import hat4Hover from "./Image/c4-4.avif";
import hat5 from "./Image/c5.avif";
import hat5Hover from "./Image/c5-5.avif";
import hat6 from "./Image/c6.avif";
import hat6Hover from "./Image/c6-6.avif";
import hat7 from "./Image/c7.avif";
import hat7Hover from "./Image/c7-7.avif";
import hat8 from "./Image/c8.avif";
import hat8Hover from "./Image/c8-8.avif";

export default function Product() {
  const [popup, setPopup] = useState(false);

  const products = [
    { id: 1, img: hat1, hover: hat1Hover, price: "$25.00" },
    { id: 2, img: hat2, hover: hat2Hover, price: "$20.00" },
    { id: 3, img: hat3, hover: hat3Hover, price: "$25.00" },
    { id: 4, img: hat4, hover: hat4Hover, price: "$25.00" },
    { id: 5, img: hat5, hover: hat5Hover, price: "$30.00" },
    { id: 6, img: hat6, hover: hat6Hover, price: "$22.00" },
    { id: 7, img: hat7, hover: hat7Hover, price: "$28.00" },
    { id: 8, img: hat8, hover: hat8Hover, price: "$35.00" },
  ];

  return (
    <>
    
      <section className="product-section" id="shop">
        <h2 className="collection-title">LIMITED EDITION COLLECTION</h2>

        <div className="products-grid">
          {products.map((p) => (
            <article key={p.id} className="product-card">
              <Link to={`/product/${p.id}`} className="product-link">
                <div className="product-media">
                  <img src={p.img} className="product-image main-img" />
                  <img src={p.hover} className="product-image hover-img" />
                </div>

                <h3 className="product-title">I'm a Product</h3>
                <p className="product-price">{p.price}</p>
              </Link>

              <button
                className="add-to-cart-btn"
                onClick={() => setPopup(true)}
              >
                Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>

      <AddToCartPopup show={popup} onClose={() => setPopup(false)} />
    </>
  );
}
