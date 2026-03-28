import React from 'react';
import { motion } from 'motion/react';
import CyberButton from '../common/CyberButton';
import CanCanvas from '../common/CanCanvas';

const HeroSection: React.FC = React.memo(() => {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 py-20 cyber-grid overflow-hidden bg-background-dark transition-all duration-700 ease-in-out">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div 
          key="hero-text-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-white text-6xl md:text-8xl lg:text-[120px] font-black leading-[0.8] tracking-tighter uppercase font-sans">
              ЗЛАМАЙ<br />
              <span className="text-primary">СВОЇ МЕЖІ</span>
            </h1>
            <div className="max-w-md border-l-4 border-primary pl-6 mt-6">
              <p className="text-gray-300 text-lg md:text-xl font-mono leading-relaxed uppercase tracking-tight">
                Жодних компромісів — лише чиста енергія та кібер-естетика для тих, хто тренується на межі.
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <CyberButton className="h-18.75 px-12 text-2xl font-black w-full sm:w-auto">
              ХОЧУ ЕНЕРГІЮ
            </CyberButton>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-center"
        >
          {/* 
             REMOVED: bg-primary/20 blur backdrop to stop greenish tint spill on the matte black can.
             Container height standardized (750px) to provide safe internal 3D scene padding.
          */}
          <div className="relative w-full h-125 sm:h-150 lg:h-187.5 flex items-center justify-center lg:justify-center z-10 overflow-visible">
            <CanCanvas />
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default HeroSection;
