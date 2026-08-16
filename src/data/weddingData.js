import gallery1 from "../assets/gallery-1.jpg";
import gallery2 from "../assets/gallery-2.jpg";
import gallery3 from "../assets/gallery-3.jpg";
import gallery4 from "../assets/gallery-4.jpg";
import gallery5 from "../assets/gallery-5.jpg";
import gallery6 from "../assets/gallery-6.jpg";

export const weddingData = {
  couple: {
    bride: "Pathumi",
    groom: "Charith",
    combined: "Pathumi & Charith",
  },
  date: {
    iso: "2026-12-12", // YYYY-MM-DD for countdown
    formatted: "Saturday, 12th December 2026",
    year: "2026",
    month: "December",
    day: "12",
  },
  ceremony: {
    time: "05:30 PM",
    description: "Poruwa Ceremony",
  },
  reception: {
    time: "06:00 PM - 11:30 PM",
    description: "Wedding Reception",
  },
  venue: {
    name: "Grand Ballroom, Waters Edge",
    address: "316 Hugo Welgama Mawatha, Battaramulla, Sri Lanka",
    locationName: "Battaramulla, Sri Lanka",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Waters+Edge+Battaramulla+Sri+Lanka", // Clickable location link
  },
  dressCode: {
    theme: "Pastel Elegance & Formal Attire",
    colors: [
      { name: "Rose Gold", hex: "#B76E79" },
      { name: "Sage Green", hex: "#87A96B" },
      { name: "Cream/Ivory", hex: "#FFFDD0" },
      { name: "Classic Navy", hex: "#000080" },
    ],
    notes: "We kindly request our guests to dress in formal attire. Wearing shades of pastels, rose gold, or champagne is encouraged.",
  },
  songTitle: "Wasanthye Mal Pipila",
  playlistUrl: "https://song.sgp1.digitaloceanspaces.com/song/165/7776.mp3", // Actual song: Wasanthaye Mal Pipila by Chitral Somapala
  gallery: [
    { id: 1, url: gallery1, caption: "Pre-shoot Moment 1" },
    { id: 2, url: gallery2, caption: "Pre-shoot Moment 2" },
    { id: 3, url: gallery3, caption: "Pre-shoot Moment 3" },
    { id: 4, url: gallery4, caption: "Pre-shoot Moment 4" },
    { id: 5, url: gallery5, caption: "Pre-shoot Moment 5" },
    { id: 6, url: gallery6, caption: "Pre-shoot Moment 6" },
  ]
};
