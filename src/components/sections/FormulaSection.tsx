import React from 'react';
import { motion } from 'motion/react';

const FormulaSection: React.FC = () => {
  return (
    <section className="bg-rich-black py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        <div className="max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-10 text-white uppercase font-bold"
          >
            ФОРМУЛА БЕЗ <br/>
            <span className="text-primary">КОМПРОМІСІВ.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-sans text-2xl md:text-4xl lg:text-5xl leading-tight text-white/80 uppercase tracking-tighter transition-all"
          >
            МЕГАДОЗИ <span className="text-primary font-black">ТАУРИНУ</span>, ЧИСТИЙ <span className="text-primary font-black">КОФЕЇН</span> ТА МАТРИЦЯ <span className="text-primary font-black">BCAA</span> ДЛЯ ВІДНОВЛЕННЯ ПРЯМО НА ПІДХОДІ.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default FormulaSection;
