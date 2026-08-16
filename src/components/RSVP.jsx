import React, { useState } from "react";

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    status: "attending",
    guests: "1",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate RSVP submission
    console.log("RSVP Submitted:", formData);
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="py-24 px-6 bg-white text-center">
      <div className="max-w-2xl mx-auto space-y-12">
        <div className="space-y-4">
          <p className="text-wedding-accent tracking-widest text-xs uppercase font-medium">Kindly Respond</p>
          <h2 className="text-3xl md:text-4xl text-wedding-emerald">RSVP</h2>
        </div>

        <div className="wedding-card p-8 md:p-12 text-left max-w-xl mx-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <span className="text-4xl text-wedding-accent">💌</span>
              <h3 className="text-2xl text-wedding-emerald">Thank You!</h3>
              <p className="text-sm text-wedding-dark/70">
                Your response has been submitted. We look forward to celebrating with you!
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-xs uppercase tracking-widest text-wedding-accent hover:text-wedding-accent/80 font-bold underline mt-4"
              >
                Edit Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Full Name"
                  className="w-full border-b border-wedding-accent/25 focus:border-wedding-accent bg-transparent py-2 text-sm focus:outline-none transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="Email"
                  className="w-full border-b border-wedding-accent/25 focus:border-wedding-accent bg-transparent py-2 text-sm focus:outline-none transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">Attendance</label>
                  <select 
                    className="w-full border border-wedding-accent/20 rounded-md bg-transparent p-2 text-sm focus:outline-none focus:border-wedding-accent transition-colors"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="attending">Attending</option>
                    <option value="declining">Regretfully Decline</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">Number of Guests</label>
                  <select 
                    className="w-full border border-wedding-accent/20 rounded-md bg-transparent p-2 text-sm focus:outline-none focus:border-wedding-accent transition-colors"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    disabled={formData.status === "declining"}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">Message for the Couple</label>
                <textarea 
                  rows="3"
                  placeholder="Leave a message..."
                  className="w-full border border-wedding-accent/20 rounded-md bg-transparent p-2 text-sm focus:outline-none focus:border-wedding-accent transition-colors"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full btn-emerald py-3 uppercase tracking-widest text-xs font-semibold"
              >
                Send Response
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
