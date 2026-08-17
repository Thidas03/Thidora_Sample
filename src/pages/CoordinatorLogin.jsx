import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function CoordinatorLogin() {
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Retrieve stored passcode or default to PATHUMI2026
    const correctPasscode = localStorage.getItem("coordinatorPasscode") || "PATHUMI2026";

    if (passcode === correctPasscode) {
      sessionStorage.setItem("coordinatorAuthenticated", "true");
      navigate("/admin");
    } else {
      setError("Incorrect passcode. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-wedding-bg flex flex-col justify-center items-center px-4 relative">
      {/* Decorative floral motifs or borders */}
      <div className="absolute inset-4 md:inset-8 border border-wedding-accent/25 rounded-lg pointer-events-none"></div>

      <div className="wedding-card bg-white/80 backdrop-blur-md p-8 md:p-10 max-w-md w-full border border-wedding-accent/20 shadow-lg text-center space-y-6 relative z-10">
        <div className="space-y-2">
          <span className="text-3xl text-wedding-accent">🔑</span>
          <h1 className="text-2xl md:text-3xl text-wedding-burgundy font-serif font-light">
            Coordinator Access
          </h1>
          <p className="text-xs text-wedding-dark/60 tracking-wider">
            Private access for wedding coordinators
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div className="space-y-1 relative">
            <label className="block text-xs uppercase tracking-wider text-wedding-dark/60 font-semibold">
              Passcode
            </label>
            <div className="relative">
              <input
                type={showPasscode ? "text" : "password"}
                required
                placeholder="Enter passcode"
                className="w-full border-b border-wedding-accent/30 focus:border-wedding-burgundy bg-transparent py-2 pr-12 text-sm focus:outline-none transition-colors tracking-wide"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError(""); // clear error on type
                }}
              />
              <button
                type="button"
                className="absolute right-2 top-2 text-xs font-semibold text-wedding-accent hover:text-wedding-burgundy transition-colors"
                onClick={() => setShowPasscode(!showPasscode)}
              >
                {showPasscode ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-700 text-xs font-semibold animate-pulse">
              {error}
            </p>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full btn-emerald py-3 uppercase tracking-widest text-xs font-semibold"
            >
              Verify &amp; Enter
            </button>
          </div>
        </form>

        <div className="pt-4 border-t border-wedding-accent/10">
          <Link
            to="/"
            className="text-[10px] uppercase tracking-widest text-wedding-dark/50 hover:text-wedding-burgundy transition-colors font-bold"
          >
            ← Back to Invitation
          </Link>
        </div>
      </div>
    </div>
  );
}
