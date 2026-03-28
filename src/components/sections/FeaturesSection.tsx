import React from 'react';
import { ShieldAlert, Target, BatteryCharging } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 border-y border-primary/10 bg-linear-to-b from-background-dark to-rich-black relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
        <div className="flex flex-col items-center text-center gap-6 group">
          <div className="w-24 h-24 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500 shadow-[0_0_30px_rgba(60,249,26,0.1)]">
            <Target size={40} className="drop-shadow-[0_0_8px_rgba(60,249,26,0.8)]" />
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-2xl font-black uppercase tracking-tight font-sans">Точність</h4>
            <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-62.5">
              Максимальна концентрація на кожному повторенні за рахунок нейронного драйву.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-6 group">
          <div className="w-24 h-24 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500 shadow-[0_0_30px_rgba(60,249,26,0.1)]">
            <BatteryCharging size={40} className="drop-shadow-[0_0_8px_rgba(60,249,26,0.8)]" />
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-2xl font-black uppercase tracking-tight font-sans">Заряд</h4>
            <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-62.5">
              Стабільний потік енергії без "відкатів" та різких падінь цукру.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-6 group">
          <div className="w-24 h-24 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500 shadow-[0_0_30px_rgba(60,249,26,0.1)]">
            <ShieldAlert size={40} className="drop-shadow-[0_0_8px_rgba(60,249,26,0.8)]" />
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-2xl font-black uppercase tracking-tight font-sans">Захист</h4>
            <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-62.5">
              Адаптогени захищають ЦНС від перевантажень під час пікових сетів.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};


export default FeaturesSection;
