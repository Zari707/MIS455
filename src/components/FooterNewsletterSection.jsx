import React from "react";
import personWithCat from "../assets/Girl-holding-puppy-footer-img.png";
import footerLogo from "../assets/Pawsh-footer-logo.png";
import footerHeadphone from "../assets/Footer-headphone-icon.png";
import { FaAngleRight, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const FooterNewsletterSection = () => {
  return (
    <div className="bg-white">
      {/* Newsletter Section */}
      <div className="relative z-20 max-w-6xl mx-auto -mb-32">
        {/* Person Image */}
        <img
          src={personWithCat}
          alt="Person holding puppy"
          className="absolute left-12 -bottom-32 z-30"
          style={{ width: "511px", height: "629px" }}
        />

        {/* Lavender Box */}
        <div className="bg-[#bb98fd] rounded-4xl flex items-center relative overflow-visible shadow-lg w-[1110px] h-[400px] p-20 translate-y-32 translate-x-6">
          {/* Text + Input */}
          <div className="ml-122">
            <p className="uppercase text-lg text-white tracking-widest">
              News letter
            </p>
            <h3 className="text-5xl font-bold text-white !mb-5">
              Subscribe To Our Newsletter
            </h3>
            <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden w-[500px] h-[64px]">
              <input
                type="email"
                placeholder="Enter Your Email:"
                className="flex-grow px-5 text-base text-[#7e7986] outline-none border-none"
              />
              <button
                className="!bg-[#fbab2a] text-white font-semibold px-8 py-5 text-base rounded-full"
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
     <footer className="bg-[#180a32] text-white -mt-20 relative z-10 min-h-[700px]">
  <div className="max-w-6xl mx-auto grid grid-cols-[444px_222px_136.5px_237.5px] gap-8 p-8 pt-90">
    {/* Column 1 */}
    <div
      style={{ width: "444px", height: "234.2px" }}
      className="bg-[#180a32]"
    >
      <img src={footerLogo} alt="Pawsh logo" className="mb-4" />
      <p className="text-sm text-[#B0A7C0] mb-4">
        At Pawsh, we believe every pet deserves gentle, loving care. From quick check-ups to routine wellness visits, we make it easy to book an appointment and keep tails wagging.
      </p>
            <div className="flex items-start gap-3 mt-4">
              <img
                src={footerHeadphone}
                alt="Phone icon"
                className="w-74px h-50px"
              />
               <div className="flex flex-col">
    <span className="text-base">+5688 2988 632</span>
    <span className="text-sm text-[#B0A7C0]">Got Questions? Call us 24/7</span>
  </div>
</div>
</div>
          {/* Column 2 */}
          <div style={{ width: "212px", height: "234.2px" }}>
            <h4 className="text-[22px] font-bold 
            !mb-2">Working Hours</h4>
            <p className="text-sm text-[16px] !mb-4">
              Monday – Saturday <br /> 
              <span className="text-[#B0A7C0]">12:00 pm – 14:45 pm</span>
            </p>
            <p className="text-sm text-[16px] !mb-4">
              Sunday – Thursday <br /> 
              <span className="text-[#B0A7C0]">17:30 pm – 00:00 pm</span>
            </p>
            <p className="text-sm text-[16px]">
              Friday – Saturday <br /> 
              <span className="text-[#B0A7C0]">17:30 pm – 00:00 pm</span>
            </p>
          </div>

          {/* Column 3 */}
        <div style={{ width: "136.5px", height: "234.2px" }}>
  <h4 className="text-lg text-[22px] font-bold !mb-2">Navigation</h4>
<ul className="space-y-2 text-[16px]">
  {[
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Packages", href: "/packages" },
    { name: "Gallery", href: "/gallery" },
  ].map((item) => (
    <li key={item.name}>
      <a
        href={item.href}
        className="group flex items-center gap-2 text-[#d1c4e9] transition-colors"
      >
        <FaAngleRight className="text-[#d1c4e9] group-hover:text-[#fbab2a] transition-colors" />
        <span className="group-hover:text-[#fbab2a] transition-colors">{item.name}</span>
      </a>
    </li>
  ))}
</ul>
</div>


          {/* Column 4 */}
<div style={{ width: "237.5px", height: "234.2px" }}>
  <h4 className="text-[22px] font-bold !mb-2">Contact Us</h4>

  <p className="font-semibold text-[16px] !mb-2">Address:</p>
  <p className="text-sm text-[#B0A7C0] !mb-2">
18 Rd No 18, Dhaka 1212, Bangladesh  </p>

  <p className="font-semibold text-[16px] !mb-2">Email:</p>
  <p className="text-sm text-[16px] text-[#B0A7C0] !mb-2">
    <a href="mailto:info@pawshpetcare.com" className="hover:underline">
      info@pawshpetcare.com
    </a>
  </p>

  <div className="flex gap-3 mt-4">
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2b1848] hover:bg-[#fbab2a] transition-colors"
    >
      <FaFacebookF className="text-white text-lg" />
    </a>
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2b1848] hover:bg-[#fbab2a] transition-colors"
    >
      <FaTwitter className="text-white text-lg" />
    </a>
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2b1848] hover:bg-[#fbab2a] transition-colors"
    >
      <FaInstagram className="text-white text-lg" />
    </a>
          </div>
        </div>
</div>
        <div className="text-center text-[14px] text-[#B0A7C0] py-6 border-t border-gray-700">
          Copyright © Pawsh 2025. All rights reserved
        </div>
      </footer>
    </div>
  );
};

export default FooterNewsletterSection;
