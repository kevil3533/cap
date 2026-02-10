import React from "react";
import "./App.css";

export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-card">

        {/* LOGO */}
        <div className="brand-logo">
          RAW <span>ETC</span>
        </div>

        <p className="brand-tagline">PREMIUM CAPS • STREET CULTURE</p>

        {/* FORM */}
        <form className="login-form">
          <div className="input-group">
            <input type="email" required />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>

          <button className="login-btn">LOGIN</button>

          <div className="login-footer">
            <span>Forgot password?</span>
            <span className="signup">Create account</span>
          </div>
        </form>

      </div>
    </div>
  );
}
