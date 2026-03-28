import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const videos = [
  '/video/Energy_drink_bottle_1.mp4',
  '/video/Energy_drink_bottle_2.mp4',
  '/video/Energy_drink_bottle_3.mp4',
  '/video/Energy_drink_bottle_4.mp4',
];

const VideoSequencer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">
      {/* Background Overlay for Depth */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black via-transparent to-black opacity-40" />
      
      {/* Industrial Grid / Scanline Overlay */}
      <div className="absolute inset-0 z-20 cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 z-20 scanner-line opacity-5 pointer-events-none" />

      {/* Video Transition Layer */}
      <AnimatePresence mode="wait">
        <motion.video
          key={videos[currentIndex]}
          ref={videoRef}
          src={videos[currentIndex]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          autoPlay
          muted
          playsInline
          onEnded={handleEnded}
          className="w-full h-full object-cover scale-105" // Slight scale to help with masking
        />
      </AnimatePresence>

      {/* Noise/Grain Overlay */}
      <div className="absolute inset-0 z-30 opacity-[0.03] pointer-events-none noise-bg" />
    </div>
  );
};

export default VideoSequencer;
