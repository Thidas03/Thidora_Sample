import React, { useState, useEffect } from "react";
import { weddingData } from "../data/weddingData";

export default function Countdown() {
  const { date } = weddingData;
  const targetDate = new Date(`${date.iso}T00:00:00`).getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = targetDate - new Date().getTime();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTime(); // run once immediately
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds }
  ];

  return (
    <section id="countdown" className="py-16 px-6 bg-wedding-emerald text-white text-center relative overflow-hidden">
      {/* Decorative leaf motifs or shapes */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-5 pointer-events-none">🌿</div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 pointer-events-none">🌿</div>

      <div className="max-w-xl mx-auto space-y-6 relative z-10">
        <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">
          Counting Down to the Big Day
        </p>

        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
          {timeBlocks.map((block) => (
            <div key={block.label} className="bg-white/10 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/10">
              <span className="block text-2xl md:text-4xl font-serif font-light text-wedding-accent">
                {String(block.value).padStart(2, "0")}
              </span>
              <span className="block text-[10px] md:text-xs uppercase tracking-widest text-white/70 mt-1">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
