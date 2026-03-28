import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import NavDrawer from './NavDrawer';
import { motion, useScroll, useSpring } from 'motion/react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`w-full fixed top-0 left-0 right-0 z-100 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-rich-black/80 backdrop-blur-xl border-b border-white/5 py-4' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center w-full relative">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center border-2 border-primary bg-black/50 overflow-hidden relative group">
              <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
                <path d="M18 4L8 18H16L14 28L24 14H16L18 4Z" fill="white" className="group-hover:fill-primary transition-colors" />
              </svg>
            </div>
            <div className="font-display text-2xl md:text-3xl font-black text-white tracking-widest uppercase hidden sm:block">
              POWER<span className="text-primary italic">ENERGY</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10 font-mono text-xs font-bold uppercase tracking-[0.2em]">
            <a href="#products" className="text-white/60 hover:text-primary transition-colors hover:glow-primary">ПРОДУКТИ</a>
            <a href="#reviews" className="text-white/60 hover:text-primary transition-colors hover:glow-primary">ВІДГУКИ</a>
            <a href="#faq" className="text-white/60 hover:text-primary transition-colors hover:glow-primary">FAQ</a>
            
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="group flex items-center gap-4 border border-white/10 hover:border-primary/50 px-6 py-3 transition-all duration-300 bg-white/5 hover:bg-primary/5"
            >
              <span className="text-white group-hover:text-primary font-bold">МЕНЮ</span>
              <Menu className="w-5 h-5 text-primary group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="w-12 h-12 flex items-center justify-center border border-white/10 bg-white/5 text-primary"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Scroll Progress Line */}
          <motion.div 
            className="absolute -bottom-px left-0 h-0.5 bg-primary z-50 origin-[0%]"
            style={{ scaleX }}
          />
        </div>
      </header>

      <NavDrawer 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
      />
    </>
  );
};

export default Header;
