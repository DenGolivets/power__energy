import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

const ProductsSection: React.FC = () => {
  const products = [
    {
      title: "POWERENERGY CLASSIC",
      description: "Базова формула. Безкомпромісна енергія для тих, хто знає ціну результату.",
      price: "150 UAH",
      image: "/products/classic.png",
      accent: "primary",
      isHit: false
    },
    {
      title: "POWERENERGY NEON RUSH",
      description: "+50% Кофеїну. Ультра-концентрація для найдовших та найважчих рейдів.",
      price: "150 UAH",
      image: "/products/neon_rush.png",
      accent: "neon-cyan",
      isHit: true
    },
    {
      title: "POWERENERGY VOID",
      description: "Без кофеїну. Тільки чистий фокус та памп для нічних тренувань.",
      price: "150 UAH",
      image: "/products/void.png",
      accent: "white",
      isHit: false
    }
  ];

  return (
    <section id="products" className="bg-rich-black py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8 border-b-2 border-primary/20 pb-8">
          <h2 className="font-display text-6xl md:text-8xl text-white font-bold uppercase tracking-tighter">АРСЕНАЛ</h2>
          <p className="font-mono text-primary text-xl tracking-[0.2em] uppercase font-bold animate-pulse">Обери свій калібр</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col w-full bg-rich-black/40 border border-white/5 hover:border-primary/40 transition-all duration-500 group relative cyber-shadow overflow-hidden"
            >
              {product.isHit && (
                <div className="absolute top-6 right-0 bg-primary text-background-dark font-sans text-xs font-black px-6 py-2 uppercase z-20 shadow-[0_0_20px_rgba(60,249,26,0.6)] animate-pulse rotate-[4deg] origin-right">
                  Хіт продажу
                </div>
              )}
              
              <div className="h-112.5 w-full bg-black/40 p-12 relative overflow-hidden flex items-center justify-center">
                <div className={`absolute inset-0 bg-linear-to-t from-${product.accent === 'primary' ? 'primary' : 'neon-cyan'}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="h-full object-contain filter group-hover:scale-110 group-hover:rotate-2 transition-transform duration-700 relative z-10 drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col p-10 gap-8 grow bg-black/20">
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-3xl text-white font-bold uppercase leading-none tracking-tight group-hover:text-primary transition-colors">{product.title}</h3>
                  <p className="text-gray-400 text-sm font-mono leading-relaxed">{product.description}</p>
                </div>
                
                <div className="mt-auto flex flex-col gap-6">
                  <div className="font-mono text-primary text-4xl font-black tracking-tighter">
                    {product.price} <span className="text-xs text-white/40 tracking-wider">/ БАНКА</span>
                  </div>
                  <button className="w-full py-6 font-display text-xl font-bold bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background-dark transition-all duration-500 flex justify-center items-center gap-4 group/btn relative overflow-hidden">
                    <span className="relative z-10 uppercase tracking-widest">КУПИТИ</span>
                    <ShoppingCart className="relative z-10 transition-transform group-hover/btn:scale-125" size={24} />
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
