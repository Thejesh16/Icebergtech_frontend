import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About"
import Services from "./pages/Services/Services";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />


        <Route path="/about" element={<div>About Page</div>} />

        <Route path="/services/frontend-development" element={<div>Frontend Development</div>} />
        <Route path="/services/backend-development" element={<div>Backend Development</div>} />
        <Route path="/services/full-stack-development" element={<div>Full Stack Development</div>} />
        <Route path="/services/devops-solutions" element={<div>DevOps Solutions</div>} />
        <Route path="/services/ai-ml" element={<div>AI ML</div>} />
        <Route path="/services/testing-qa" element={<div>Testing QA</div>} />

        <Route path="/products" element={<div>Products</div>} />

        <Route path="/blog" element={<div>Blog</div>} />

        <Route path="/contact" element={<div>Contact</div>} />

        

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;