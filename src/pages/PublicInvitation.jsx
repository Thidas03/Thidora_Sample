import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Invitation from '../components/Invitation';
import Countdown from '../components/Countdown';
import WeddingDetails from '../components/WeddingDetails';
import Venue from '../components/Venue';
import Gallery from '../components/Gallery';
import RSVP from '../components/RSVP';
import Wishes from '../components/Wishes';
import MusicPlayer from '../components/MusicPlayer';
import Footer from '../components/Footer';

export default function PublicInvitation() {
  return (
    <div className="min-h-screen bg-wedding-bg text-wedding-dark font-sans selection:bg-wedding-accent/20 overflow-x-hidden">
      {/* 0. Navbar (Sticky Navigation) */}
      <Navbar />
      
      {/* 1. Hero Section */}
      <Hero />
      
      {/* 2. Invitation Section */}
      <Invitation />
      
      {/* 3. Countdown Section */}
      <Countdown />
      
      {/* 4. Wedding Details Section */}
      <WeddingDetails />
      
      {/* 5. Venue Section */}
      <Venue />
      
      {/* 6. Gallery Section */}
      <Gallery />
      
      {/* 7. RSVP Section */}
      <RSVP />
      
      {/* 8. Wishes Section */}
      <Wishes />
      
      {/* 10. Music Player (Floating Player widget) */}
      <MusicPlayer />
      
      {/* 11. Footer Section */}
      <Footer />
    </div>
  );
}
