import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Topbar from "./Topbar";
import Navbar from "./Navbar";
import Firstpage from "./Firstpage";
import Product from "./Product";
import About from "./About";
import Footer from "./Footer";
import Login from "./Login";

import Productdetail1 from "./Productdetail1";
import Productdetail2 from "./Productdetail2";
import Productdetail3 from "./Productdetail3";
import Productdetail4 from "./Productdetail4";
import Productdetail5 from "./Productdetail5";
import Productdetail6 from "./Productdetail6";
import Productdetail7 from "./Productdetail7";
import Productdetail8 from "./Productdetail8";

function Home() {
  return (
    <>
      <Firstpage />
      <Product />
      <About />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Topbar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/product/1" element={<Productdetail1 />} />
        <Route path="/product/2" element={<Productdetail2 />} />
        <Route path="/product/3" element={<Productdetail3 />} />
        <Route path="/product/4" element={<Productdetail4 />} />
        <Route path="/product/5" element={<Productdetail5 />} />
        <Route path="/product/6" element={<Productdetail6 />} />
        <Route path="/product/7" element={<Productdetail7 />} />
        <Route path="/product/8" element={<Productdetail8 />} />

        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
