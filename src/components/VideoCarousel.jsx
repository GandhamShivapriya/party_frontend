import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import { FaPlay } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import VideoModal from './VideoModal';
import LoadingSpinner from './LoadingSpinner';

function getYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&?/\s]{11})/);
  return match ? match[1] : null;
}

// Fallback videos if API is unavailable
const FALLBACK_VIDEOS = [
  { id: 1, youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Party Annual Rally 2024 - Highlights' },
  { id: 2, youtube_url: 'https://www.youtube.com/watch?v=9bZkp7q19f0', title: 'Youth Empowerment Summit' },
  { id: 3, youtube_url: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk', title: 'National Development Conference 2024' },
];

export default function VideoCarousel() {
  const { data, loading, error } = useFetch('/api/videos');
  const [activeVideo, setActiveVideo] = useState(null);

  const videos = (data && data.length > 0) ? data : FALLBACK_VIDEOS;

  return (
    <section id="videos" className="py-20 bg-bgLight dark:bg-bgDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Watch & Learn</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary dark:text-white mt-2">
            Campaign Videos
          </h2>
          <p className="text-textLight/70 dark:text-textDark/70 mt-3 max-w-xl mx-auto">
            Watch our latest rallies, speeches, and campaign highlights.
          </p>
        </motion.div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <Swiper
            modules={[Navigation, Autoplay, FreeMode]}
            navigation
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={4500}
            freeMode={{
              enabled: true,
              momentum: false,
            }}
            allowTouchMove
            loop={videos.length > 1}
            breakpoints={{
              0:    { slidesPerView: 1, spaceBetween: 16 },
              768:  { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="pb-10"
          >
            {videos.map(video => {
              const ytId = getYouTubeId(video.youtube_url || video.youtubeUrl);
              const thumb = ytId
                ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                : 'https://picsum.photos/480/270?random=99';
              const title = (video.title || '').length > 80
                ? video.title.slice(0, 80) + '...'
                : video.title;

              return (
                <SwiperSlide key={video.id}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                    onClick={() => setActiveVideo(video)}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={thumb}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-secondary rounded-full p-4 shadow-lg">
                          <FaPlay className="text-white text-xl ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        Play
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="font-heading font-semibold text-textLight dark:text-textDark text-sm leading-snug">
                        {title}
                      </p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </div>

      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
}
