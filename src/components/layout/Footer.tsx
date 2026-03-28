import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Send, 
  Video,
  ArrowUpRight
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-rich-black border-t border-white/10 pt-24 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20 font-mono text-sm">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-8">
            <div className="font-display font-bold text-4xl tracking-tight text-white uppercase">
              POWER<span className="text-primary">ENERGY</span>
            </div>
            <p className="text-gray-400 uppercase leading-relaxed max-w-70">
              Екстремальний заряд для тих, хто тренується на межі можливостей. Зламай свої межі.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-bold uppercase mb-2 border-b-2 border-primary/30 pb-2 w-max text-lg">НАВІГАЦІЯ</h3>
            <nav className="flex flex-col gap-4">
              {["ПРОДУКТИ", "ПЕРЕВАГИ", "ПРО НАС", "FAQ"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-primary transition-all duration-300 w-max flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 duration-300">{item}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contacts */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-bold uppercase mb-2 border-b-2 border-primary/30 pb-2 w-max text-lg">КОНТАКТИ</h3>
            <div className="flex flex-col gap-5">
              <a href="tel:+380000000" className="text-gray-300 hover:text-primary transition-colors flex items-center gap-4 w-max">
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="font-bold">+38 (000) 000-00-00</span>
              </a>
              <a href="mailto:support@powerenergy.ua" className="text-gray-300 hover:text-primary transition-colors flex items-center gap-4 w-max">
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>support@powerenergy.ua</span>
              </a>
              <div className="text-gray-400 flex items-start gap-4 max-w-55">
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs">КИЇВ, ВУЛ. ЕНЕРГЕТИЧНА 42, Блок B</span>
              </div>
            </div>
          </div>

          {/* Column 4: Socials */}
          <div className="flex flex-col gap-8">
            <h3 className="text-white font-bold uppercase mb-2 border-b-2 border-primary/30 pb-2 w-max text-lg">МЕРЕЖІ</h3>
            <div className="flex gap-5">
              {[
                { icon: Globe, label: "Website" },
                { icon: Send, label: "Telegram" },
                { icon: Video, label: "Video" }
              ].map((social) => (
                <a 
                  key={social.label}
                  href="#" 
                  aria-label={social.label}
                  className="w-14 h-14 rounded-xl border border-white/5 bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-rich-black hover:border-primary hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(60,249,26,0.3)] transition-all duration-500 group"
                >
                  <social.icon className="w-6 h-6 group-hover:scale-110 duration-500" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 text-gray-500 font-mono text-[10px] md:text-sm uppercase gap-6">
          <p>© 2024 POWERENERGY UA. ВСІ ПРАВА ЗАХИЩЕНІ.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors tracking-widest">ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ</a>
            <a href="#" className="hover:text-primary transition-colors tracking-widest">УМОВИ ВИКОРИСТАННЯ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
