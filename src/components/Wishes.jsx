import React, { useState } from "react";

export default function Wishes() {
  const [wishes, setWishes] = useState([
    { id: 1, name: "Amali & Nimal", message: "Congratulations Pathumi and Charith! Wishing you a lifetime of love and happiness together. Can't wait to celebrate!" },
    { id: 2, name: "Kasun Jayasekara", message: "So happy for you guys! May your wedding day be as beautiful and special as your love story." },
  ]);
  const [newWish, setNewWish] = useState({ name: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newWish.name.trim() && newWish.message.trim()) {
      setWishes([
        ...wishes,
        {
          id: Date.now(),
          name: newWish.name,
          message: newWish.message
        }
      ]);
      setNewWish({ name: "", message: "" });
    }
  };

  return (
    <section id="wishes" className="py-24 px-6 bg-wedding-bg text-center">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-4">
          <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">Guest Book</p>
          <h2 className="text-3xl md:text-4xl text-wedding-emerald">Well Wishes</h2>
        </div>

        {/* Wishes Form */}
        <div className="wedding-card p-6 md:p-8 max-w-xl mx-auto text-left">
          <h3 className="text-xl text-wedding-emerald font-serif mb-4">Leave a Wish</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input 
                type="text" 
                required
                placeholder="Your Name"
                className="w-full border-b border-wedding-accent/25 focus:border-wedding-accent bg-transparent py-2 text-sm focus:outline-none transition-colors"
                value={newWish.name}
                onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
              />
            </div>
            <div>
              <textarea 
                rows="2"
                required
                placeholder="Congratulations message..."
                className="w-full border border-wedding-accent/20 rounded-md bg-transparent p-2 text-sm focus:outline-none focus:border-wedding-accent transition-colors"
                value={newWish.message}
                onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="btn-gold py-2 text-xs uppercase tracking-widest font-semibold"
            >
              Send Wish
            </button>
          </form>
        </div>

        {/* Wishes Feed */}
        <div className="max-w-xl mx-auto space-y-4">
          {wishes.map((wish) => (
            <div key={wish.id} className="bg-white p-6 rounded-xl border border-wedding-accent/10 shadow-sm text-left">
              <p className="font-serif italic text-wedding-dark/80 text-sm md:text-base">
                "{wish.message}"
              </p>
              <p className="text-right text-xs uppercase tracking-widest text-wedding-accent font-semibold mt-4">
                — {wish.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
