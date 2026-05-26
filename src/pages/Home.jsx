import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import VideoCarousel from '../components/VideoCarousel';
import Principles from '../components/Principles';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import MembershipModal from '../components/MembershipModal';
import About from '../components/About';

export default function Home() {
  const [showModal, setShowModal] = useState(true);
  const [modalDelay, setModalDelay] = useState(1500);

  const openMembershipModal = () => {
    setModalDelay(0);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark text-textLight dark:text-textDark">
      <Navbar />

      <main>
        <Hero onJoinClick={openMembershipModal} />
        <About/>
        <VideoCarousel />
        <Principles />
        <Gallery />
        <Contact />
      </main>

      <Footer />
      <Chatbot />

      {showModal && (
        <MembershipModal delay={modalDelay} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
