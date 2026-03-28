import React from 'react';
import { ChevronRight } from 'lucide-react';
import FAQItem from './FAQItem';

const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="w-full py-24 px-6 md:px-10 relative bg-rich-black">
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-[48px] md:text-[64px] font-bold text-white leading-none uppercase">
            СИСТЕМА <span className="text-neon-green">FAQ</span>
          </h2>
          <p className="font-mono text-gray-400 uppercase tracking-widest">ЧАСТІ ЗАПИТАННЯ // ОНОВЛЕНО: 27.03.2026</p>
        </div>
        
        <div className="flex flex-col">
          <FAQItem 
            question="ЩО В СКЛАДІ? ЧОМУ ВІН ТАКИЙ ПОТУЖНИЙ?" 
            answer="Максимально дозволені дозування робочих інгредієнтів: 400мг кофеїну безводного, 6г цитруліну малату для пампу, 3.2г бета-аланіну для витривалості та матриця ноотропів для лазерного фокусу. Жодних прихованих сумішей — весь склад на етикетці."
          />
          <FAQItem 
            question="ЧИ МОЖНА ПИТИ ВНОЧІ?" 
            answer="Ні, якщо ви плануєте спати в найближчі 6 годин. Формула містить потужні стимулятори ЦНС. Для вечірніх тренувань рекомендуємо використовувати нашу версію POWERENERGY VOID (Без кофеїну), яка дає памп і фокус без стимуляції."
          />
          <FAQItem 
            question="ЯК ПРАВИЛЬНО ПРИЙМАТИ?" 
            answer="Почніть з половини мірної ложки (1/2 скупа), щоб перевірити толерантність. Змішайте з 200-300 мл холодної води за 20-30 хвилин до тренування. Ніколи не перевищуйте 1 повну мірну ложку протягом 24 годин."
          />
          <FAQItem 
            question="ЩО ЗА ПОДРАЗНЕННЯ ШКІРИ ПІСЛЯ ПРИЙОМУ?" 
            answer="Це нормальна реакція на Бета-аланін (парестезія) — відчуття легкого поколювання шкіри. Воно абсолютно безпечне і проходить через 30-40 хвилин, особливо коли ви починаєте інтенсивне тренування."
          />
        </div>
        
        <div className="mt-8 flex justify-center">
          <button className="font-display px-10 py-4 bg-rich-black border-2 border-neon-cyan text-neon-cyan text-xl hover:bg-neon-cyan hover:text-rich-black transition-colors brutal-shadow-cyan uppercase group flex items-center gap-3">
            ПОСТАВИТИ ПИТАННЯ СУПОРТУ
            <ChevronRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
