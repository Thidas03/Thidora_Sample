import React from "react";
import { weddingData } from "../data/weddingData";

export default function Gallery() {
  const { gallery } = weddingData;

  return (
    <section id="gallery" className="py-24 px-6 bg-wedding-bg text-center">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-4">
          <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">Moments captured</p>
          <h2 className="text-3xl md:text-4xl text-wedding-emerald">Gallery</h2>
        </div>

        {/* Responsive grid showing gallery images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {gallery.map((photo) => (
            <div 
              key={photo.id} 
              className="group relative h-96 bg-white rounded-2xl border border-wedding-accent/15 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-wedding-accent/30"
            >
              {photo.url ? (
                <img 
                  src={photo.url} 
                  alt={photo.caption || "Gallery Photo"} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-tr from-wedding-accent/5 to-wedding-emerald/5 z-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
