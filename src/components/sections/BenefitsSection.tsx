import React from 'react';
import { Zap, Crosshair, Droplets, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      title: "ВИБУХОВА СИЛА",
      description: "Збільшуй робочі ваги вже на першому тренуванні.",
      icon: <Zap className="text-primary" size={32} />,
      hoverBorder: "hover:border-primary"
    },
    {
      title: "ЛАЗЕРНИЙ ФОКУС",
      description: "Абсолютна концентрація на кожному повторенні.",
      icon: <Crosshair className="text-neon-cyan" size={32} />,
      hoverBorder: "hover:border-neon-cyan"
    },
    {
      title: "НУЛЬ ЦУКРУ",
      description: "Чиста енергія без інсулінових гойдалок та спадів.",
      icon: <Droplets className="text-primary" size={32} />,
      hoverBorder: "hover:border-primary"
    },
    {
      title: "МАКСИМАЛЬНИЙ ПАМП",
      description: "Потужний кровообіг завдяки спеціальній матриці.",
      icon: <Activity className="text-neon-cyan" size={32} />,
      hoverBorder: "hover:border-neon-cyan"
    }
  ];

  return (
    <section className="bg-rich-black py-24 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-4xl md:text-5xl text-white font-bold uppercase tracking-tighter">ПЕРЕВАГИ</h3>
          <p className="text-gray-400 text-lg font-mono uppercase tracking-widest leading-normal">
            Розроблено для екстремальних навантажень.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`flex flex-col gap-6 bg-rich-black/40 border border-white/10 p-10 transition-all duration-300 group ${benefit.hoverBorder} hover:bg-rich-black/60 cyber-shadow`}
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                {benefit.icon}
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="font-display text-2xl text-white font-bold uppercase">{benefit.title}</h4>
                <p className="text-gray-400 text-base font-normal leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
