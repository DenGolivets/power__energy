import React from 'react';
import { Star } from 'lucide-react';

const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="w-full py-24 px-6 md:px-10 border-b-2 border-gray-800 relative overflow-hidden bg-rich-black">
      <div className="absolute top-10 left-10 text-[80px] md:text-[120px] font-display font-bold text-[#111111] leading-none select-none z-0 opacity-50">
        ВІДГУКИ
      </div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-neon-green/5 blur-[100px] rounded-full z-0"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8">
          <span className="font-display text-neon-green text-[80px] leading-none -mt-5 hidden md:block">"</span>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-[32px] md:text-[64px] font-bold text-white leading-[1.1] uppercase">
              ЄДИНИЙ ПРЕ-ВОРК, ЯКИЙ РЕАЛЬНО ПРАЦЮЄ. РЕШТА — СИРОП.
            </h2>
            <div className="flex items-center gap-6 mt-4">
              <div className="w-16 h-16 border-2 border-neon-cyan bg-gray-800 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0fooO9twNYaigJ3jHCplotFJosD6u7P3iREvmEIT8KVwJvPeYVrMA7eUIAAiasL9LPPYIwk_kNBOwMXWEYBhrEU_15A_9GnbTtySTgIY-FfjgPJ6ax6pY-yLZ2Cf2K0aA0pxURm_fFJ0YXCeU3VYtto7DHw5WJPnDcO6zHVdrJayTlZkW73UnRcf6Z2CQTniqhUC70_L86DHvq3VT855RgDqOtg0UjTWr6AbM8a7_ATYHOtVC0J5TcYdfkkGog8KXT5vNpH-dRj1Y" 
                  alt="Alexey" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-neon-green uppercase">ОЛЕКСІЙ</p>
                <p className="font-mono text-gray-400 text-sm uppercase tracking-wider">ПАУЕРЛІФТЕР / 12 РОКІВ СТАЖУ</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-[#111111] border border-gray-800 p-8 hover:border-neon-cyan transition-colors group relative">
            <div className="flex text-neon-green mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="font-sans text-lg text-gray-300 mb-6 uppercase leading-relaxed">
              "Пробиває толерантність до кофеїну. Фокус такий, ніби бачиш крізь стіни. Жодного крашу після тренування."
            </p>
            <p className="font-mono text-neon-cyan text-sm uppercase font-bold">МАКСИМ, КРОСФІТ</p>
          </div>
          <div className="bg-[#111111] border border-gray-800 p-8 hover:border-neon-cyan transition-colors group relative">
            <div className="flex text-neon-green mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="font-sans text-lg text-gray-300 mb-6 uppercase leading-relaxed">
              "Смак Neon Rush - це щось. Але головне - енергія рівна, без тремору. Беру вже третю банку."
            </p>
            <p className="font-mono text-neon-cyan text-sm uppercase font-bold">ДМИТРО, БОДІБІЛДИНГ</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
