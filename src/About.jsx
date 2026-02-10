import React from "react";
import "./App.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-left">
          <h1 className="about-title">
            Buy Caps for Men Online from Chokore
          </h1>

          <p className="about-text">
            Welcome to Chokore, your ultimate destination for premium quality
            caps and hats for men. Elevate your style game with our curated
            collection of fashion accessories for men. Whether you're looking
            for a casual snapback, a trendy dad hat, or a classic fedora, we
            have the perfect cap to complement your outfit and reflect your
            unique personality.
          </p>

          <h2 className="about-subtitle">
            How to Choose the Right Caps for Your Outfits
          </h2>

          <p className="about-text">
            Choosing the right cap can enhance your overall look and add a
            touch of class to your style. Consider factors such as the
            occasion, your personal style, and the colour scheme of your
            outfit. For casual wear, opt for baseball or trucker caps, while
            flat caps and fedoras elevate formal looks.
          </p>

          <h2 className="about-subtitle">
            Why Choose Chokore for Caps for Men
          </h2>

          <ul className="about-list">
            <li><strong>Top-notch Quality:</strong> Premium materials</li>
            <li><strong>Unique Designs:</strong> Modern & stylish</li>
            <li><strong>Perfect Fit:</strong> Designed for comfort</li>
            <li><strong>Versatile Styles:</strong> Casual to formal</li>
          </ul>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">
          <h3 className="price-title">
            Caps For Men – Best Price List
          </h3>

          <table className="price-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Type</th>
                <th>Material</th>
                <th>Fit</th>
                <th>Occasion</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Paisley Reversible Bucket Hat</td>
                <td>Bucket</td>
                <td>Cotton</td>
                <td>Regular</td>
                <td>Casual</td>
                <td>₹1,200</td>
              </tr>

              <tr>
                <td>Heritage Houndstooth Ivy Cap</td>
                <td>Ivy</td>
                <td>Wool Blend</td>
                <td>Snug</td>
                <td>Formal</td>
                <td>₹2,490</td>
              </tr>

              <tr>
                <td>Plaid Winter Wool Ivy Cap</td>
                <td>Ivy</td>
                <td>Wool</td>
                <td>Comfort</td>
                <td>Winter</td>
                <td>₹2,490</td>
              </tr>

              <tr>
                <td>Classic Denim Ivy Cap</td>
                <td>Ivy</td>
                <td>Denim</td>
                <td>Regular</td>
                <td>Casual</td>
                <td>₹999</td>
              </tr>

              <tr>
                <td>Distressed Tie-Dye Baseball Cap</td>
                <td>Baseball</td>
                <td>Cotton</td>
                <td>Adjustable</td>
                <td>Street</td>
                <td>₹699</td>
              </tr>

              <tr>
                <td>Ripped Denim Ivy Cap</td>
                <td>Ivy</td>
                <td>Denim</td>
                <td>Regular</td>
                <td>Casual</td>
                <td>₹1,500</td>
              </tr>

              <tr>
                <td>Vintage Striped Ivy Cap</td>
                <td>Ivy</td>
                <td>Cotton Blend</td>
                <td>Comfort</td>
                <td>Semi-Formal</td>
                <td>₹2,199</td>
              </tr>

              <tr>
                <td>Crocodile Print Baseball Cap</td>
                <td>Baseball</td>
                <td>PU Leather</td>
                <td>Adjustable</td>
                <td>Party</td>
                <td>₹1,200</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
