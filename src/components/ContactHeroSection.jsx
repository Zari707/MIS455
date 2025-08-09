import React from "react";
import { ShoppingCart, Search } from "lucide-react";
import logo from "../assets/logo.png";
import bgImage from "../assets/sub-banner-img.jpg";

const ContactHeroSection = () => {
  return (
    <div className="min-h-screen font-main bg-white">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white z-50">
        <div className="w-full mx-auto px-4 py-6 flex justify-between items-center">
          {/* Logo Only */}
          <img src={logo} alt="Pawsh Logo" className="w-43px h-130px" />

          {/* Navigation Menu */}
          <nav className="hidden md:flex space-x-12 text-medium text-black font-normal font-main">
            <a href="#" className="hover:text-purple-700">Home</a>
            <a href="#" className="hover:text-purple-700">About Us</a>
            <a href="#" className="hover:text-purple-700">Services</a>
            <a href="#" className="hover:text-purple-700">Pricing</a>
            <a href="#" className="hover:text-purple-700">Pages</a>
            <a href="#" className="hover:text-purple-700">Contact Us</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Search className="w-90px h-20px text-gray-700 hover:text-purple-700 cursor-pointer" />
            <div className="relative">
              <ShoppingCart className="w-32px h-20px text-gray-700 hover:text-purple-700 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
      className="relative bg-cover bg-center bg-no-repeat py-55 text-center"
  style={{
    backgroundImage: `url(${bgImage})`,
  }}
  >
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center">
          <h1
            className="text-[85px] font-extrabold text-[#180A32] mb-8"
            style={{ fontFamily: "'Archivo', sans-serif" }}
          >
            Contact Us
          </h1>
          <p
            className="mt-4 max-w-[600px] text-[20px] leading-[28px] text-[#544e5f] font-thin"
            style={{ fontFamily: "'Archivo', sans-serif" }}
          >
            Whether it’s a question or a paw-sitive suggestion, we’re all ears! <br />
  Get in touch — we’re here to help you and your furry companions.
          </p>

          {/* Breadcrumb */}
          <div className="mt-4 inline-flex items-center bg-white shadow rounded-full px-8 py-3 text-[18px] font-normal text-[#180A32] space-x-2">
  <span>Home</span>
  <span className="text-gray-400">/</span>
  <span className="text-[#180A32] font-normal">Contact Us</span>
</div>
        </div>
      </section>
    </div>
  );
};

export default ContactHeroSection;
