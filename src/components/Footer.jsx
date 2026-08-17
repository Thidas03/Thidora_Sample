import React from "react";
import { Link } from "react-router-dom";
import { weddingData } from "../data/weddingData";

export default function Footer() {
  const { couple, date } = weddingData;

  return (
    <footer id="footer" className="py-12 px-6 bg-wedding-emerald text-white/80 text-center border-t border-wedding-accent/15">
      <div className="max-w-2xl mx-auto space-y-4">
        <h3 className="font-serif text-2xl text-wedding-accent">
          {couple.bride} &amp; {couple.groom}
        </h3>
        <p className="text-xs uppercase tracking-widest font-semibold text-white/50">
          {date.formatted}
        </p>
        <div className="w-8 h-[1px] bg-wedding-accent/40 mx-auto my-4"></div>
        <p className="text-[10px] text-white/40 tracking-wider">
          Made with ♥ for Pathumi &amp; Charith's wedding.
        </p>

        <div className="pt-4 border-t border-white/5 mt-4">
          <Link 
            to="/coordinator" 
            className="text-[9px] uppercase tracking-[0.2em] text-white/30 hover:text-wedding-accent transition-colors font-bold"
          >
            Coordinator
          </Link>
        </div>
      </div>
    </footer>
  );
}
