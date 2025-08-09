import React from 'react';

const MapSection = () => {
  return (
    <div className="w-full h-[500px] mt-0">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.543287956504!2d90.40463918131007!3d23.79927251552395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c705f6b9f5e9%3A0x55343e2b409754fb!2s18%20Rd%20No%2018%2C%20Dhaka%201212%2C%20Bangladesh!5e0!3m2!1sen!2sau!4v1754752928103!5m2!1sen!2sau"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-none"
      ></iframe>
    </div>
  );
};

export default MapSection;
