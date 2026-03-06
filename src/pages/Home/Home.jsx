import React from "react";

import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WorkingProcess from "./components/WorkingProcess";
import WhyUsSection from "./components/WhyUSSection";
import ProductsServices from "./components/ProductsServices";

const Home = () => {
  return (
    <>
      <HeroSection />
      <WhyUsSection />
      <ProductsServices />
      <AboutSection />
      <ServicesSection />
      <WorkingProcess />
    </>
  );
};

export default Home;