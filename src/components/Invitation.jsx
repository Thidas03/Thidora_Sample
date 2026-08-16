import React from "react";
import { weddingData } from "../data/weddingData";

export default function Invitation() {
  const { couple } = weddingData;

  return (
    <section id="invitation" className="py-24 px-6 bg-white/40 text-center relative">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-wedding-accent text-3xl font-serif">❦</div>
        <h2 className="text-3xl md:text-4xl text-wedding-emerald tracking-wide">
          Our Wedding Invitation
        </h2>
        
        <p className="font-serif text-lg md:text-xl text-wedding-dark/80 leading-relaxed max-w-xl mx-auto italic">
          "Together with our families, we, {couple.bride} & {couple.groom}, joyfully invite you to share in our celebration of love and commitment."
        </p>

        <p className="text-sm md:text-base text-wedding-dark/60 leading-relaxed max-w-lg mx-auto">
          Your presence and blessing on our special day would mean the world to us. Please join us as we exchange our vows and begin our new journey together.
        </p>
        
        <div className="w-12 h-[1px] bg-wedding-accent/50 mx-auto pt-4"></div>
      </div>
    </section>
  );
}
