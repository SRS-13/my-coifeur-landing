import React from "react";
import AboutSection from "./components/AboutSection";
import HeroSlider from "./components/HeroSlider";
import Header from "./components/Header";
import ServicesSection from "./components/Services.";
import AppShowcaseSection from "./components/AppShowcaseSection";
import DownloadAppSection from "./components/DownloadAppSection";
import CompanyInformationSection from "./components/CompanyInformationSection";
import Footer from "./components/Footer";

export default function page() {
  return (
    <div>
      <Header />
      <HeroSlider />
      <AboutSection />
      <ServicesSection />
      <AppShowcaseSection />
      <DownloadAppSection />
      <CompanyInformationSection />
      <Footer />
    </div>
  );
}
