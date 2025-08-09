import React from "react";
import trophy from "../assets/trophy.png";
import clients from "../assets/clients.png";
import certificate from "../assets/certificate.png";
import shield from "../assets/shield.png";

const stats = [
  { icon: trophy, value: "85+", label: "Awards Win", bgColor: "bg-[#f0fffb]", cardClass: "" },
  { icon: clients, value: "96k", label: "Happy Clients", bgColor: "bg-[#f9eff1]", cardClass: "translate-y-8" },
  { icon: certificate, value: "60+", label: "Professional Vets", bgColor: "bg-[#faf8ff]", cardClass: "" },
  { icon: shield, value: "99.99%", label: "Protection", bgColor: "bg-[#f8f4e8]", cardClass: "translate-y-8" },
];

const StatsSection = () => {
  return (
    <section className="bg-white pt-28 pb-40">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 scale-115 transform translate-x-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`${item.bgColor} rounded-2xl text-center ${item.cardClass} flex flex-col items-center justify-center`}
            style={{ width: "200px", height: "220px" }}
          >
            {/* Icon Circle */}
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-4 overflow-hidden">
              <img
                src={item.icon}
                alt={item.label}
                className="w-14 h-14 object-contain transition-transform duration-300 ease-in-out hover:scale-125"
              />
            </div>

            {/* Value */}
            <h3 className="text-2xl font-bold text-[#180a32]">{item.value}</h3>

            {/* Label */}
            <p className="text-base text-gray-500">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
