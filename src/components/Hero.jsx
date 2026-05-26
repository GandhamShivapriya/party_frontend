import { useState } from 'react';
import { motion } from 'framer-motion';
import heroFallback from '../assets/hero.png';

export default function Hero({ onJoinClick }) {
  const [videoError, setVideoError] = useState(false);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background Video / Fallback */}
      {!videoError ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      ) : (
        <img
          src={heroFallback}
          alt="Party rally"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent px-4 py-1.5 rounded-full text-sm font-medium"
          >
            ★ Official Party Website
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-white leading-tight"
          >
            People's <span className="text-accent">Party</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl font-light"
          >
            Building a stronger nation through transparency, unity, and progress for every citizen.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <button
              onClick={onJoinClick}
              className="bg-secondary hover:bg-red-700 text-white font-heading font-bold px-8 py-3 rounded-full text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
            >
              Join the Movement
            </button>
            <button
              onClick={() => document.getElementById('principles')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white text-white hover:bg-white hover:text-primary font-heading font-bold px-8 py-3 rounded-full text-lg transition-all duration-300"
            >
              Our Manifesto
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
