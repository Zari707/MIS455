import React from "react";
import ContactHeroSection from "./components/ContactHeroSection";
import ContactDetailsSection from "./components/ContactDetailsSection";
import MapSection from './components/MapSection';
import StatsSection from './components/StatsSection';
import FooterNewsletterSection from "./components/FooterNewsletterSection";


function App() {
  return (
    <div className="App">
      <ContactHeroSection />
      <ContactDetailsSection />
            <MapSection />
            <StatsSection />
            <FooterNewsletterSection />
    </div>
  );
}

export default App;
