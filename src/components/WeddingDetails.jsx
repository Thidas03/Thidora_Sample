import React from "react";
import { weddingData } from "../data/weddingData";

export default function WeddingDetails() {
  const { ceremony, reception, venue } = weddingData;

  return (
    <section id="details" className="py-24 px-6 bg-wedding-bg text-center">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-4">
          <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">When &amp; Where</p>
          <h2 className="text-3xl md:text-4xl text-wedding-emerald">Wedding Details</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Ceremony Card */}
          <div className="wedding-card p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-3xl text-wedding-accent font-serif">💍</div>
              <h3 className="text-2xl text-wedding-emerald">{ceremony.description}</h3>
              <div className="w-8 h-[1px] bg-wedding-accent mx-auto"></div>
              <p className="font-serif text-lg italic text-wedding-dark/80">{ceremony.time}</p>
            </div>
            <div className="mt-6 text-xs text-wedding-dark/50 uppercase tracking-widest">
              Formal Traditional Ceremony
            </div>
          </div>

          {/* Reception Card */}
          <div className="wedding-card p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-3xl text-wedding-accent font-serif">🥂</div>
              <h3 className="text-2xl text-wedding-emerald">{reception.description}</h3>
              <div className="w-8 h-[1px] bg-wedding-accent mx-auto"></div>
              <p className="font-serif text-lg italic text-wedding-dark/80">{reception.time}</p>
            </div>
            <div className="mt-6 text-xs text-wedding-dark/50 uppercase tracking-widest">
              Dinner, Drinks &amp; Celebration
            </div>
          </div>
        </div>

        <p className="text-sm text-wedding-dark/60 italic pt-4">
          Both events will take place at the beautiful {venue.name}, {venue.locationName}.
        </p>
      </div>
    </section>
  );
}
