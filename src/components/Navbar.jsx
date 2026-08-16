import React, { useState, useEffect } from "react";
import { weddingData } from "../data/weddingData";

export default function Navbar() {
  const { couple } = weddingData;
  const initials = `${couple.bride[0]} & ${couple.groom[0]}`;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-wedding-bg/95 backdrop-blur-md border-b border-wedding-accent/10 shadow-sm py-4" 
        : "bg-transparent py-6"
    }`}>
      <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
        <span className={`font-serif text-xl md:text-2xl font-semibold tracking-wider transition-colors duration-300 ${
          isScrolled ? "text-wedding-burgundy" : "text-white"
        }`}>
          {initials}
        </span>
        <div className={`flex space-x-6 text-xs md:text-sm font-medium tracking-widest uppercase transition-colors duration-300 ${
          isScrolled ? "text-wedding-dark/80" : "text-white/90"
        }`}>
          <a href="#hero" className="hover:text-wedding-accent transition-colors">Home</a>
          <a href="#details" className="hover:text-wedding-accent transition-colors">Details</a>
          <a href="#rsvp" className="hover:text-wedding-accent transition-colors">RSVP</a>
        </div>
      </div>
    </nav>
  );
}
