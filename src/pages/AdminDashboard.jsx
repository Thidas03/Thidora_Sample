import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { weddingData } from "../data/weddingData";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  // --- LOCAL STATES FOR MOCK DATA ---
  const [weddingDetails, setWeddingDetails] = useState({
    bride: weddingData.couple.bride,
    groom: weddingData.couple.groom,
    date: weddingData.date.formatted,
    isoDate: weddingData.date.iso,
    ceremonyTime: weddingData.ceremony.time,
    receptionTime: weddingData.reception.time,
    venueName: weddingData.venue.name,
    venueAddress: weddingData.venue.address,
    googleMapsUrl: weddingData.venue.googleMapsUrl,
  });

  const [galleryItems, setGalleryItems] = useState([
    { id: 1, name: "Pre-shoot Moment 1", url: "/src/assets/gallery-1.jpg" },
    { id: 2, name: "Pre-shoot Moment 2", url: "/src/assets/gallery-2.jpg" },
    { id: 3, name: "Pre-shoot Moment 3", url: "/src/assets/gallery-3.jpg" },
    { id: 4, name: "Pre-shoot Moment 4", url: "/src/assets/gallery-4.jpg" },
    { id: 5, name: "Pre-shoot Moment 5", url: "/src/assets/gallery-5.jpg" },
    { id: 6, name: "Pre-shoot Moment 6", url: "/src/assets/gallery-6.jpg" },
  ]);

  const [newImageName, setNewImageName] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");

  const [rsvps, setRsvps] = useState([
    { id: 1, name: "Amal Perera", guests: 2, attendance: "attending", meal: "Chicken", message: "Excited to be there!", date: "2026-08-15" },
    { id: 2, name: "Dilini Fernando", guests: 1, attendance: "attending", meal: "Vegetarian", message: "Wishing you both the absolute best!", date: "2026-08-14" },
    { id: 3, name: "Sahan Gunawardena", guests: 0, attendance: "declined", meal: "None", message: "So sorry I cannot make it, congrats!", date: "2026-08-12" },
    { id: 4, name: "Priyantha Jayasinghe", guests: 4, attendance: "attending", meal: "Fish", message: "Cheers to the happy couple!", date: "2026-08-10" },
    { id: 5, name: "Kavindi Ranasinghe", guests: 2, attendance: "attending", meal: "Vegetarian", message: "Can't wait for the big day!", date: "2026-08-08" },
  ]);

  const [rsvpSearch, setRsvpSearch] = useState("");
  const [rsvpFilter, setRsvpFilter] = useState("all");

  const [wishes, setWishes] = useState([
    { id: 1, name: "Amali & Nimal", message: "Congratulations Pathumi and Charith! Wishing you a lifetime of love and happiness together. Can't wait to celebrate!", date: "2026-08-15", status: "approved" },
    { id: 2, name: "Kasun Jayasekara", message: "So happy for you guys! May your wedding day be as beautiful and special as your love story.", date: "2026-08-14", status: "approved" },
    { id: 3, name: "Random Guest", message: "Test spam message here.", date: "2026-08-13", status: "pending" },
  ]);

  const [newPasscode, setNewPasscode] = useState("");
  const [passcodeSuccess, setPasscodeSuccess] = useState("");

  // --- HANDLERS ---
  const handleLogout = () => {
    sessionStorage.removeItem("coordinatorAuthenticated");
    navigate("/coordinator");
  };

  const handleSaveDetails = (e) => {
    e.preventDefault();
    alert("Changes saved locally! (These will be linked to the live database in the next phase.)");
  };

  const handleAddGalleryImage = (e) => {
    e.preventDefault();
    if (newImageUrl.trim()) {
      setGalleryItems([
        ...galleryItems,
        {
          id: Date.now(),
          name: newImageName || `Gallery Photo ${galleryItems.length + 1}`,
          url: newImageUrl,
        },
      ]);
      setNewImageName("");
      setNewImageUrl("");
      alert("Image added to gallery list!");
    }
  };

  const handleDeleteGalleryImage = (id) => {
    setGalleryItems(galleryItems.filter((item) => item.id !== id));
  };

  const handleReorderImage = (index, direction) => {
    const newItems = [...galleryItems];
    const targetIndex = index + direction;
    if (targetIndex >= 0 && targetIndex < newItems.length) {
      const temp = newItems[index];
      newItems[index] = newItems[targetIndex];
      newItems[targetIndex] = temp;
      setGalleryItems(newItems);
    }
  };

  const handleUpdateWishStatus = (id, newStatus) => {
    setWishes(
      wishes.map((w) => (w.id === id ? { ...w, status: newStatus } : w))
    );
  };

  const handleDeleteWish = (id) => {
    setWishes(wishes.filter((w) => w.id !== id));
  };

  const handleChangePasscode = (e) => {
    e.preventDefault();
    if (newPasscode.trim()) {
      localStorage.setItem("coordinatorPasscode", newPasscode);
      setPasscodeSuccess("Passcode updated successfully!");
      setNewPasscode("");
      setTimeout(() => setPasscodeSuccess(""), 3000);
    }
  };

  // --- MOCK SUMMARY STATS ---
  const acceptedResponses = rsvps.filter((r) => r.attendance === "attending");
  const declinedResponses = rsvps.filter((r) => r.attendance === "declined");
  const totalGuests = acceptedResponses.reduce((sum, r) => sum + r.guests, 0);

  const filteredRsvps = rsvps.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(rsvpSearch.toLowerCase());
    const matchesFilter =
      rsvpFilter === "all" ||
      (rsvpFilter === "attending" && r.attendance === "attending") ||
      (rsvpFilter === "declined" && r.attendance === "declined");
    return matchesSearch && matchesFilter;
  });

  // --- NAVIGATION TAB ITEMS ---
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "details", label: "Wedding Details", icon: "✏️" },
    { id: "gallery", label: "Gallery", icon: "🖼️" },
    { id: "rsvp", label: "RSVPs", icon: "✉️" },
    { id: "wishes", label: "Wishes", icon: "✍️" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800 font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-wedding-burgundy text-white flex flex-col p-6 space-y-8 z-10 shrink-0 shadow-md">
        <div className="space-y-1">
          <h2 className="text-xl font-serif font-light text-wedding-accent tracking-wide">
            {weddingDetails.bride} &amp; {weddingDetails.groom}
          </h2>
          <p className="text-[10px] uppercase tracking-wider text-white/50 font-bold">
            Coordinator Panel
          </p>
        </div>

        <nav className="flex flex-col space-y-1 grow">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 text-left ${
                activeTab === item.id
                  ? "bg-white/10 text-wedding-accent border-l-4 border-wedding-accent"
                  : "text-white/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-left text-red-300 hover:bg-red-950/20 hover:text-red-100 transition-all mt-auto"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Dashboard Content panel */}
      <main className="grow p-6 md:p-10 space-y-6 overflow-y-auto max-h-screen">
        
        {/* Active Tab Page Header */}
        <header className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-wedding-burgundy font-light uppercase tracking-wide">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-slate-500">
              Manage invitation content and guest interactions
            </p>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-wedding-accent hover:text-wedding-burgundy border border-wedding-accent/30 hover:border-wedding-burgundy px-3 py-1.5 rounded-full transition-all"
          >
            View Live Invite ↗
          </a>
        </header>

        {/* PAGE 1: DASHBOARD OVERVIEW */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Wedding overview card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="space-y-1 text-center md:text-left">
                <span className="text-xs uppercase font-bold text-wedding-accent tracking-wider">Countdown Target</span>
                <h3 className="text-xl font-serif font-light text-wedding-burgundy">{weddingDetails.date}</h3>
                <p className="text-xs text-slate-500">{weddingDetails.venueName}, {weddingDetails.venueAddress}</p>
              </div>
              <div className="bg-wedding-bg border border-wedding-accent/20 px-6 py-3 rounded-xl text-center">
                <span className="block text-2xl font-serif text-wedding-burgundy font-semibold">12</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Dec 2026</span>
              </div>
            </div>

            {/* Grid stats overview cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-2">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total RSVPs</span>
                <span className="text-3xl font-serif font-light text-wedding-burgundy block">{rsvps.length}</span>
                <span className="text-[10px] text-slate-500 block">responses received</span>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-2">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Accepted Guests</span>
                <span className="text-3xl font-serif font-light text-green-700 block">{totalGuests}</span>
                <span className="text-[10px] text-slate-500 block">attending in total</span>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-2">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Declined RSVPs</span>
                <span className="text-3xl font-serif font-light text-red-700 block">{declinedResponses.length}</span>
                <span className="text-[10px] text-slate-500 block">regrets sent</span>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-2">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Wedding Wishes</span>
                <span className="text-3xl font-serif font-light text-wedding-accent block">{wishes.length}</span>
                <span className="text-[10px] text-slate-500 block">congratulations messages</span>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 2: WEDDING DETAILS FORM */}
        {activeTab === "details" && (
          <form onSubmit={handleSaveDetails} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200/80 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Bride's Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.bride}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, bride: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Groom's Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.groom}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, groom: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Wedding Date (Formatted)</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.date}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, date: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Wedding Date (ISO Code)</label>
                <input
                  type="date"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.isoDate}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, isoDate: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Ceremony Time</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.ceremonyTime}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, ceremonyTime: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Reception Time</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.receptionTime}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, receptionTime: e.target.value })}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Venue Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.venueName}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, venueName: e.target.value })}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Venue Address</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.venueAddress}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, venueAddress: e.target.value })}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Google Maps URL</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={weddingDetails.googleMapsUrl}
                  onChange={(e) => setWeddingDetails({ ...weddingDetails, googleMapsUrl: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button type="submit" className="btn-emerald font-semibold uppercase tracking-widest text-xs">
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* PAGE 3: GALLERY MANAGEMENT */}
        {activeTab === "gallery" && (
          <div className="space-y-6">
            {/* Add new image form */}
            <form onSubmit={handleAddGalleryImage} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
              <h3 className="font-serif text-lg text-wedding-burgundy font-light">Add New Gallery Image</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Image Name/Caption"
                  className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={newImageName}
                  onChange={(e) => setNewImageName(e.target.value)}
                />
                <input
                  type="text"
                  required
                  placeholder="Image URL (e.g. /src/assets/gallery-x.jpg)"
                  className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-emerald py-2 px-5 text-xs font-semibold uppercase tracking-widest">
                  Add Image
                </button>
              </div>
            </form>

            {/* List and reorder existing images */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
              <div className="p-5 border-b border-slate-200">
                <h3 className="font-serif text-lg text-wedding-burgundy font-light">Gallery Images ({galleryItems.length})</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {galleryItems.map((item, idx) => (
                  <div key={item.id} className="p-4 flex items-center justify-between space-x-4">
                    <div className="flex items-center space-x-4">
                      {/* Image Thumbnail */}
                      <div className="w-12 h-12 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-200">
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-[10px] text-slate-400 break-all">{item.url}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Reorder buttons */}
                      <button
                        onClick={() => handleReorderImage(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 px-2 text-xs border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40"
                      >
                        ▲
                      </button>
                      <button
                        onClick={() => handleReorderImage(idx, 1)}
                        disabled={idx === galleryItems.length - 1}
                        className="p-1 px-2 text-xs border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40"
                      >
                        ▼
                      </button>
                      
                      {/* Delete button */}
                      <button
                        onClick={() => handleDeleteGalleryImage(item.id)}
                        className="p-1.5 px-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 4: RSVP MANAGEMENT TABLE */}
        {activeTab === "rsvp" && (
          <div className="space-y-6">
            {/* Filter and search bar */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col sm:flex-row justify-between gap-4 items-center">
              <input
                type="text"
                placeholder="Search guests by name..."
                className="w-full sm:max-w-xs border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-wedding-burgundy"
                value={rsvpSearch}
                onChange={(e) => setRsvpSearch(e.target.value)}
              />
              <div className="flex space-x-2 shrink-0">
                {["all", "attending", "declined"].map((filterOpt) => (
                  <button
                    key={filterOpt}
                    onClick={() => setRsvpFilter(filterOpt)}
                    className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all ${
                      rsvpFilter === filterOpt
                        ? "bg-wedding-burgundy text-white shadow-sm"
                        : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {filterOpt}
                  </button>
                ))}
              </div>
            </div>

            {/* RSVPs Table card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                      <th className="p-4">Guest Name</th>
                      <th className="p-4">Attendance</th>
                      <th className="p-4">Guests</th>
                      <th className="p-4">Meal Pref</th>
                      <th className="p-4">Message</th>
                      <th className="p-4">Date Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRsvps.length > 0 ? (
                      filteredRsvps.map((rsvp) => (
                        <tr key={rsvp.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-semibold text-slate-800">{rsvp.name}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              rsvp.attendance === "attending"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}>
                              {rsvp.attendance}
                            </span>
                          </td>
                          <td className="p-4 text-center">{rsvp.guests}</td>
                          <td className="p-4">{rsvp.meal}</td>
                          <td className="p-4 text-xs text-slate-600 italic max-w-xs truncate" title={rsvp.message}>
                            {rsvp.message || "—"}
                          </td>
                          <td className="p-4 text-xs text-slate-500">{rsvp.date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-slate-400">
                          No matching RSVP responses found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 5: WISHES MODERATION PAGE */}
        {activeTab === "wishes" && (
          <div className="space-y-4">
            {wishes.map((wish) => (
              <div key={wish.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-slate-800">{wish.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      wish.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}>
                      {wish.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">({wish.date})</span>
                  </div>
                  <p className="text-sm italic text-slate-600">"{wish.message}"</p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {wish.status !== "approved" && (
                    <button
                      onClick={() => handleUpdateWishStatus(wish.id, "approved")}
                      className="p-1.5 px-3 text-xs bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      Approve
                    </button>
                  )}
                  {wish.status !== "hidden" && (
                    <button
                      onClick={() => handleUpdateWishStatus(wish.id, "hidden")}
                      className="p-1.5 px-3 text-xs bg-amber-50 text-amber-700 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors"
                    >
                      Hide
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteWish(wish.id)}
                    className="p-1.5 px-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGE 6: SETTINGS & PASSCODE EDIT */}
        {activeTab === "settings" && (
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200/80 space-y-6 max-w-xl">
            <h3 className="font-serif text-lg text-wedding-burgundy font-light border-b border-slate-100 pb-2">
              Coordinator Passcode Settings
            </h3>
            
            <form onSubmit={handleChangePasscode} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">New Coordinator Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Enter new passcode"
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-wedding-burgundy"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                />
              </div>

              {passcodeSuccess && (
                <p className="text-green-700 text-xs font-semibold animate-pulse">
                  {passcodeSuccess}
                </p>
              )}

              <div className="pt-2">
                <button type="submit" className="btn-emerald font-semibold uppercase tracking-widest text-xs">
                  Change Passcode
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  );
}
