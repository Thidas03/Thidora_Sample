import React from "react";
import { weddingData } from "../data/weddingData";
import coupleImg from "../assets/couple.jpg";

export default function Hero() {
  const { couple, date, venue } = weddingData;

  return (
    <section id="hero" className="min-h-screen w-full flex justify-center items-center relative overflow-hidden bg-wedding-bg py-24 px-4 md:px-8">
      {/* Blurred ambient background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-110 blur-xl opacity-35 z-0"
        style={{ backgroundImage: `url(${coupleImg})` }}
      ></div>
      {/* Dark overlay for ambient background */}
      <div className="absolute inset-0 bg-black/10 z-0"></div>

      {/* Main Centered Invitation Frame Card */}
      <div className="w-full max-w-4xl bg-wedding-bg rounded-3xl overflow-hidden shadow-2xl border border-wedding-accent/25 flex flex-col md:flex-row z-10 min-h-[75vh]">
        
        {/* Left Column: Portrait Photo (Top on Mobile, Left on Desktop) */}
        <div 
          className="w-full md:w-1/2 h-[50vh] md:h-auto bg-cover bg-[position:center_15%] relative"
          style={{ backgroundImage: `url(${coupleImg})` }}
        >
          {/* Subtle gradient to blend image on mobile bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-wedding-bg via-transparent to-transparent md:hidden"></div>
        </div>

        {/* Right Column: Elegant Typography (Bottom on Mobile, Right on Desktop) */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 text-center relative bg-wedding-bg">
          {/* Decorative frame inside text column */}
          <div className="absolute inset-4 border border-wedding-accent/20 rounded-2xl pointer-events-none"></div>

          <div className="space-y-6 z-10 max-w-sm">
            <p className="text-wedding-accent tracking-[0.25em] font-semibold text-[10px] md:text-xs uppercase">
              Save the Date
            </p>
            
            <h1 className="text-4xl md:text-5xl font-light leading-tight text-wedding-burgundy">
              {couple.bride} <span className="font-serif italic text-wedding-accent">&amp;</span> {couple.groom}
            </h1>

            <div className="w-12 h-[1px] bg-wedding-accent mx-auto my-3"></div>

            <p className="font-serif text-sm md:text-base italic text-wedding-dark/80">
              are getting married
            </p>

            <p className="text-lg md:text-2xl font-serif text-wedding-burgundy tracking-wide">
              {date.formatted}
            </p>

            <p className="text-[10px] md:text-xs text-wedding-dark/60 tracking-wider">
              {venue.name}, {venue.locationName}
            </p>

            <div className="pt-4">
              <a href="#rsvp" className="btn-emerald font-semibold uppercase tracking-widest text-[10px] px-6 py-2.5">
                RSVP Now
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
