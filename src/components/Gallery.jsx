import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import api from '../utils/api';
import Lightbox from './Lightbox';
import VideoModal from './VideoModal';
import LoadingSpinner from './LoadingSpinner';

const FALLBACK_PHOTOS = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  url: `https://picsum.photos/800/600?random=${i + 10}`,
  alt: `Gallery photo ${i + 1}`,
  title: `Event Photo ${i + 1}`,
}));

const FALLBACK_GALLERY_VIDEOS = [
  { id: 1, video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Rally Highlights' },
  { id: 2, video_url: 'https://www.youtube.com/embed/9bZkp7q19f0', title: 'Youth Summit' },
  { id: 3, video_url: 'https://www.youtube.com/embed/kJQP7kiw5Fk', title: 'Development Conference' },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('photos');
  const [photos, setPhotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get('/api/gallery/photos').catch(() => ({ data: { data: [] } })),
      api.get('/api/gallery/videos').catch(() => ({ data: { data: [] } })),
    ]).then(([photosRes, videosRes]) => {
      setPhotos(photosRes.data.data?.length ? photosRes.data.data : FALLBACK_PHOTOS);
      setVideos(videosRes.data.data?.length ? videosRes.data.data : FALLBACK_GALLERY_VIDEOS);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <section id="gallery" className="py-20 bg-bgLight dark:bg-bgDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Media</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary dark:text-white mt-2">
            Gallery
          </h2>
          <p className="text-textLight/70 dark:text-textDark/70 mt-3 max-w-xl mx-auto">
            Moments from our rallies, events, and campaigns across the nation.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white dark:bg-gray-800 rounded-full p-1 flex gap-1 shadow-md">
            {['photos', 'videos'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-heading font-semibold text-sm capitalize transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-primary text-white shadow'
                    : 'text-textLight dark:text-textDark hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : activeTab === 'photos' ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl shadow-md"
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={photo.url}
                  alt={photo.alt || photo.title}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-heading font-semibold text-sm">{photo.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => setActiveVideo(video)}
              >
                <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                  <div className="bg-secondary/80 group-hover:bg-secondary rounded-full p-5 transition-colors duration-300">
                    <FaPlay className="text-white text-2xl ml-1" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-heading font-semibold text-textLight dark:text-textDark text-sm">
                    {video.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox photos={photos} index={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
}
