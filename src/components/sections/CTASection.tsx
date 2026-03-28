import React from 'react';
import { motion } from "motion/react";

const CTASection: React.FC = () => {
  return (
    <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-6 md:px-12 py-24 bg-rich-black overflow-hidden border-t border-white/5">
      {/* Decorative Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 cyber-grid" 
      />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto text-center flex flex-col items-center gap-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[140px] leading-[0.85] tracking-tight text-white uppercase transition-all duration-75 select-none glitch-hover"
        >
          ТИ ГОТОВИЙ?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-mono text-gray-400 text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase max-w-lg"
        >
          ШЛЯХ ДО АБСОЛЮТНОЇ ПОТУЖНОСТІ ПОЧИНАЄТЬСЯ ТУТ. ЖОДНИХ КОМПРОМІСІВ.
        </motion.p>
        
        <motion.a 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#checkout"
          className="group relative inline-flex items-center justify-center bg-primary text-background-dark font-display font-semibold text-lg md:text-2xl uppercase h-16 md:h-25 px-8 md:px-20 border-2 border-primary hover:bg-background-dark hover:text-primary hover:shadow-brutal transition-colors duration-300"
        >
          <span className="relative z-10 tracking-wider">ОТРИМАТИ ЗАРЯД</span>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-background-dark border-l-2 border-t-2 border-primary transform translate-x-1/2 translate-y-1/2 rotate-45 group-hover:bg-primary group-hover:border-background-dark hidden md:block" />
        </motion.a>
      </div>
    </section>
  );
};

export default CTASection;