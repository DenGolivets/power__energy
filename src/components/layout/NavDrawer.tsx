import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight } from 'lucide-react';

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { id: 'home', label: 'ГОЛОВНА', num: '01' },
  { id: 'problems', label: 'ПРОБЛЕМИ', num: '02' },
  { id: 'features', label: 'МОЖЛИВОСТІ', num: '03' },
  { id: 'formula', label: 'ЕФЕКТ', num: '04' },
  { id: 'benefits', label: 'ПЕРЕВАГИ', num: '05' },
  { id: 'products', label: 'ПРОДУКТИ', num: '06' },
  { id: 'reviews', label: 'ВІДГУКИ', num: '07' },
  { id: 'about', label: 'ПРО НАС', num: '08' },
  { id: 'faq', label: 'FAQ', num: '09' },
  { id: 'cta', label: 'ФІНІШ', num: '10' },
];

const NavDrawer: React.FC<NavDrawerProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-rich-black/60 backdrop-blur-md z-100"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-rich-black border-l border-white/10 z-101 shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col pt-32 px-12 overflow-y-auto"
          >
            {/* HUD Scanline Effect */}
            <div className="absolute inset-0 scanner-line opacity-10 pointer-events-none" />
            
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center border border-white/10 hover:border-primary transition-colors text-white group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>

            <div className="font-mono text-[10px] text-primary tracking-[0.4em] mb-12 uppercase opacity-50">
              SYSTEM_NAVIGATION_INIT
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={onClose}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="group flex items-center justify-between py-3 border-b border-white/5 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-primary/40 group-hover:text-primary transition-colors">
                      {link.num}
                    </span>
                    <span className="font-display text-2xl md:text-3xl font-bold text-white uppercase tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {link.label}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                </motion.a>
              ))}
            </nav>


          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NavDrawer;
