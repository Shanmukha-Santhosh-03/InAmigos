import React, { useState } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Causes from './components/Causes';
import About from './components/About';
import Volunteers from './components/Volunteers';
import Gallery from './components/Gallery';
import Stories from './components/Stories';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DonationModal from './components/DonationModal';
import LightboxModal from './components/LightboxModal';

export default function App() {
  useScrollReveal();

  // Donation modal state
  const [donateOpen, setDonateOpen] = useState(false);
  const [donateCause, setDonateCause] = useState('');

  const handleDonate = (cause) => {
    setDonateCause(cause);
    setDonateOpen(true);
  };

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleLightbox = (item) => {
    setLightboxItem(item);
    setLightboxOpen(true);
  };

  return (
    <>
      <Navbar onDonate={handleDonate} />

      <main>
        <Hero onDonate={handleDonate} />
        <Causes onDonate={handleDonate} />
        <About onDonate={handleDonate} />
        <Volunteers />
        <Gallery onLightbox={handleLightbox} />
        <Stories />
        <Events onDonate={handleDonate} />
        <Contact />
      </main>

      <Footer />

      <DonationModal
        isOpen={donateOpen}
        onClose={() => setDonateOpen(false)}
        causeName={donateCause}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        item={lightboxItem}
      />
    </>
  );
}
