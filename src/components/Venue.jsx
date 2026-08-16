import React from "react";
import { weddingData } from "../data/weddingData";
import hotelImg from "../assets/hotel.png";

export default function Venue() {
  const { venue } = weddingData;

  return (
    <section id="venue" className="py-24 px-6 bg-white text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-4">
          <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">The Location</p>
          <h2 className="text-3xl md:text-4xl text-wedding-emerald">The Venue</h2>
        </div>

        <div className="wedding-card p-8 md:p-12 max-w-xl mx-auto space-y-6">
          <h3 className="text-2xl font-serif text-wedding-emerald">{venue.name}</h3>
          <p className="text-sm md:text-base text-wedding-dark/70 leading-relaxed">
            {venue.address}
          </p>
          
          {/* Map Card with actual hotel background image, clickable */}
          <a 
            href={venue.googleMapsUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block relative h-56 bg-wedding-bg rounded-xl border border-wedding-accent/15 flex flex-col justify-end p-6 overflow-hidden hover:border-wedding-accent/40 hover:shadow-md transition-all duration-300 group"
          >
            <img 
              src={hotelImg} 
              alt={venue.name} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
            />
            {/* Soft dark overlay on the bottom part of the image for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10"></div>
            
            <div className="relative z-20 text-white text-left space-y-1">
              <span className="text-2xl group-hover:scale-115 transition-transform duration-300 inline-block">📍</span>
              <span className="block text-xs uppercase tracking-widest text-wedding-accent font-bold">
                View on Google Maps
              </span>
              <span className="block text-base font-serif font-light">
                {venue.name}, {venue.locationName}
              </span>
            </div>
          </a>

          <div>
            <a 
              href={venue.googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block btn-emerald font-semibold uppercase tracking-widest text-xs"
            >
              Get Directions on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
