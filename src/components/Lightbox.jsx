import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Lightbox({ photos, index, onClose }) {
  const [current, setCurrent] = useState(index);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrent(c => Math.max(0, c - 1));
      if (e.key === 'ArrowRight') setCurrent(c => Math.min(photos.length - 1, c + 1));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, photos.length]);

  const photo = photos[current];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 z-10 transition-colors"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>

        {/* Prev */}
        {current > 0 && (
          <button
            onClick={e => { e.stopPropagation(); setCurrent(c => c - 1); }}
            className="absolute left-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 z-10 transition-colors"
            aria-label="Previous"
          >
            <FaChevronLeft size={20} />
          </button>
        )}

        {/* Image */}
        <motion.img
          key={current}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={photo.url}
          alt={photo.alt || photo.title}
          className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
          onClick={e => e.stopPropagation()}
        />

        {/* Next */}
        {current < photos.length - 1 && (
          <button
            onClick={e => { e.stopPropagation(); setCurrent(c => c + 1); }}
            className="absolute right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 z-10 transition-colors"
            aria-label="Next"
          >
            <FaChevronRight size={20} />
          </button>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          {current + 1} / {photos.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
