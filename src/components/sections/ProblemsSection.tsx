import React from 'react';
import { motion } from 'motion/react';

const ProblemCard: React.FC<{ 
  id: string; 
  title: string; 
  description: string; 
  image: string;
  index: number;
}> = ({ id, title, description, image, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative group h-[450px] overflow-hidden border-2 border-transparent hover:border-primary transition-colors duration-300 bg-background-black cyber-shadow"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale opacity-40 mix-blend-luminosity group-hover:scale-110 group-hover:opacity-60 transition-all duration-700"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background-black via-background-black/60 to-transparent" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="font-mono text-primary text-xs mb-4 tracking-[0.2em] uppercase">
          Системний збій {id}
        </div>
        <h3 className="text-4xl font-black text-white tracking-tighter uppercase leading-tight mb-4 group-hover:text-primary transition-colors">
          {title.split(' ').map((word, i) => (
            <span key={i}>{word}<br/></span>
          ))}
        </h3>
        <p className="text-gray-400 font-mono text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const ProblemsSection: React.FC = () => {
  return (
    <section className="bg-background-dark py-24 px-6 md:px-12 relative overflow-hidden text-white font-sans">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 flex flex-col md:flex-row md:items-center gap-6">
          <h2 className="text-primary text-4xl md:text-5xl font-black tracking-tighter uppercase whitespace-nowrap">
            ІДЕНТИФІКАЦІЯ ПРОБЛЕМИ
          </h2>
          <div className="h-1 flex-1 bg-gradient-to-r from-primary to-transparent opacity-30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProblemCard 
            id="01"
            title="ВТОМА НА СЕТІ?"
            description="М'язи відмовляють раніше, ніж розум. Енергетичний резерв вичерпано на середині тренування."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCYosW5xeKx7KUxVmiGmbxay5pzeVNY7eioU1Hw3CcKMs5_zs_82jmRPg_rbELEDEmEdnFQna0E0-0HdG8yAp6zQ7jQDJqaXLGN53wmSyVfLO1vIDhbtGyMXYeJa5FqAr7QklVNIYNPD_cNfzsANgal9fG64u55zwNIQgd84X9Us0My8HVHUNIIsfwqeMLHdHDpMgYzLdsC-_e7ISQpL3m8ehxiBAfgSaa_mHvc5T-RHsvkjC2xcyvOxI1p1Zkq_0fafpx9M1OMVYqt"
            index={0}
          />
          <ProblemCard 
            id="02"
            title="НЕМАЄ ФОКУСУ?"
            description="Думки розфокусовані. Відсутність концентрації не дозволяє досягти пікової нейром'язової зв'язки."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDtMcUC9KOPOj6ZTFdydHfwIBm4QsR_d5naE5GOfWHuNlC7XAlwJVM2TQbdnO5Fy4m18aWQycgtCpLiSz7Oeso1qc9YkUZZP3yzOD8C-7KIKc6Qxj4jXXmoyTfgZbGb0S4UI7qZTajnAShrFIVE2YHP89hWPdcmlVXckyC1uGUuY_bKJzJKq3Rs4WQm6UnEiYJYImeYUawQ_DarNkJ7CVAEgLinUowU_Sc9F9dRwBTFPqdIyscAi8Ax5DrWT6p-2pWoYZbSwyyQSWpJ"
            index={1}
          />
          <ProblemCard 
            id="03"
            title="ВТРАТА СИЛИ?"
            description="Робоча вага падає. Тіло відмовляється генерувати вибухову міць, необхідну для прогресу."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuC3rNDLGSJHhMNk_iZbOEhTHW9zDVbhjsWza3jFJ9TUFD96mdB3_bdY0JNW4qEPVo4vns4qoIQyWvoPyU4kIRt6tIuArh9b4M11XKmlPvbo6FMpoIRzzw0d9GMjA-ko9PgkwlxaK0ioBrIG_f7eo9dg6Wi7_NpcsrAOM9jZwfQMRj282vrJS2gaogJNDRJdklNnhA6-qA2yaz2h4KPcqdGK7xVTy87DMsdfcsB6RJi3-cIOBNLG_x5jz2zP-o7nCYVF572WDvOqZmeg"
            index={2}
          />
        </div>
      </div>
    </section>
  );
};


export default ProblemsSection;
