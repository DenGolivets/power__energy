import React from 'react';
import Marquee from '../common/Marquee';

const AboutSection: React.FC = () => {
  return (
    <section id="warehouse" className="w-full border-b-2 border-gray-800 bg-[#111111] overflow-hidden flex flex-col">
      <Marquee text="POWERENERGY EST 2024 // NO BULLSHIT // PURE ENERGY //" color="bg-neon-green" />
      
      <div className="px-6 md:px-10 py-24 flex flex-col md:flex-row gap-16 items-center max-w-7xl mx-auto">
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-md aspect-square bg-gray-900 border-2 border-gray-700 p-4">
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0oSZdf5M3dlSv8GWaiKKm1MWEJ2EreFKHAKz7DrMzzJf4CMa0dMWxzlOuNfQN-_3n7f_6yJ5rz37D-rFIF5fZGeIY-H6nObmGkIXdNr7GR0gy0Z9yOTU2LtMm9dOpRdlNT3FGmHmPoKa-wCbrkLRHLtwIFE70CCiNp5NFyrcOieh4xuhu3tWQZcN5K2461VNfAhgwbhApiQN86vWNlsXJeh_yvy3tDu7T2p3c1eWYQUpVOUWqxNk0pJ_NiFJb3D8PYsBAafflsMnc" 
                alt="Facility" 
                className="w-full h-full object-cover opacity-60 grayscale mix-blend-screen"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 border-2 border-neon-cyan transform translate-x-4 translate-y-4 -z-10"></div>
            <div className="absolute top-4 left-4 font-mono text-neon-cyan text-xs bg-rich-black px-2 border border-neon-cyan uppercase">
              FACILITY_01.USA
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col gap-8">
          <h2 className="font-display text-[40px] md:text-[48px] font-bold text-white leading-none uppercase">
            СТВОРЕНО <br/>В <span className="text-neon-green">ЛАБОРАТОРІЇ</span>,<br/>ПЕРЕВІРЕНО В <span className="text-neon-cyan">ЗАЛІ</span>.
          </h2>
          <div className="space-y-6 font-sans text-lg text-gray-300">
            <p>
              POWERENERGY EST 2024. Виробництво на сертифікованому заводі в США. Ми не робимо "смачні напої для фітнесу". Ми створюємо інструменти для досягнення екстремальних результатів.
            </p>
            <p>
              Тільки чиста енергія, клінічно доведені дозування та хардкорний склад для тих, хто не шукає компромісів і тренується на межі людських можливостей.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-sm">
            <div className="border border-gray-800 p-4 flex flex-col gap-2">
              <span className="text-neon-green text-2xl font-bold font-display">GMP</span>
              <span className="text-gray-400 uppercase">СЕРТИФІКОВАНЕ ВИРОБНИЦТВО</span>
            </div>
            <div className="border border-gray-800 p-4 flex flex-col gap-2">
              <span className="text-neon-cyan text-2xl font-bold font-display">100%</span>
              <span className="text-gray-400 uppercase">ПРОЗОРИЙ СКЛАД</span>
            </div>
          </div>
        </div>
      </div>
      
      <Marquee text="MADE IN USA // GMP CERTIFIED // CLINICAL DOSAGES //" color="bg-neon-cyan" reverse />
    </section>
  );
};

export default AboutSection;
