import React from "react";
import locationIcon from "../assets/Location-icon-contact-page.png";
import phoneIcon from "../assets/Phone-icon-contact-page.png";
import emailIcon from "../assets/Email-icon-contact-page.png";

const ContactDetailsSection = () => {
  return (
  <section className="py-30 px-14 bg-[#f9f9f9]">
    <div className="max-w-140px mx-auto pl-12 pr-60 grid md:grid-cols-2 gap-30 items-start">
      
      {/* Left Column - Contact Info */}
      <div className="flex flex-col gap-6">
        <h4 className="text-lg text-[#fbab2a] font-semibold uppercase tracking-widest">Our Info</h4>
        <h2 className="font-bold text-[#180A32] mt-6 mb-2" style={{ fontSize: "2.5rem" }}>
          Get in Touch
        </h2>
        <p className="text-gray-600 !mb-6 max-w-md">
          Visit us in person, give us a call, or send us an email — our team is here to help you and your furry friends.
        </p>

        {/* Location */}
       <div className="bg-[#f0fffb] p-4 rounded-[20px] flex items-start space-x-6 shadow-sm w-full max-w-[550px]">
    <div className="w-30 h-25 rounded-full bg-white flex items-center justify-center bob-hover">
      <img src={locationIcon} alt="Location Icon" className="w-25 h-25" />
    </div>
    <div>
      <h5 className="font-bold text-[#180A32] text-lg mb-1">Location:</h5>
      <p className="text-gray-600 text-base leading-relaxed">
        18 Rd No 18, Dhaka 1212, Bangladesh
      </p>
    </div>
  </div>

  {/* Phone Box */}
  <div className="bg-rose-50 p-6 rounded-[20px] flex items-start space-x-6 shadow-sm w-full max-w-[550px]">
    <div className="w-25 h-25 rounded-full bg-white flex items-center justify-center bob-hover">
      <img src={phoneIcon} alt="Phone Icon" className="w-25 h-25" />
    </div>
    <div>
      <h5 className="font-bold text-[#180A32] text-lg mb-1">Phone:</h5>
      <p className="text-gray-600 text-base leading-relaxed">
        +012 (345) 678 99<br />
        +012345678447
      </p>
    </div>
  </div>

  {/* Email Box */}
  <div className="bg-yellow-50 p-6 rounded-[20px] flex items-start space-x-6 shadow-sm w-full max-w-[550px]">
    <div className="w-25 h-25 rounded-full bg-white flex items-center justify-center bob-hover">
      <img src={emailIcon} alt="Email Icon" className="w-25 h-25" />
    </div>
    <div>
      <h5 className="font-bold text-[#180A32] text-lg mb-1">Email Us:</h5>
      <p className="text-gray-600 text-base leading-relaxed">
        Info@pawshpetcare.com<br />
        pawshpetcare@gmail.com
      </p>
    </div>
  </div>
</div>

      {/* Right Column - Contact Form */}
      <div className="bg-[#bb98fd] p-11 rounded-3xl w-[600px] shadow-lg relative left-[-40px]">
        <h4 className="block uppercase text-white text-[18px] font-semibold mb-2 tracking-widest">Contact Us</h4>
        <h2 className="block text-white text-3xl font-bold !mb-6">Send us a Message</h2>
        <p className="block text-white text-sm !mb-6">
          Have a question or need assistance? Fill out the form and we’ll get back to you as soon as possible!
        </p>

        <form className="grid grid-cols-1 gap-6">
          <input type="text" placeholder="Name" className="p-4 rounded-4xl bg-white text-gray-800 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="email" placeholder="Email" className="p-4 rounded-4xl bg-white text-gray-800 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="tel" placeholder="Phone" className="p-4 rounded-4xl bg-white text-gray-800 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <textarea placeholder="Message" rows="5" className="p-4 rounded-4xl bg-white text-gray-800 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
          <button type="submit" className="text-lg text-white py-3 px-6 rounded-full transition" style={{ backgroundColor: "rgb(251, 171, 42)" }}>
            Send Now
          </button>
        </form>
      </div>

    </div>
  </section>
);
};

export default ContactDetailsSection;