import { ArrowLeft, ShoppingCart, Zap, Crosshair, Droplets, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const Header = () => {
  return (
    <header className="w-full p-6 border-b border-muted/30 bg-background-dark/90 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-360 mx-auto flex items-center">
        <a href="#" className="flex items-center text-text-light hover:text-primary transition-colors group">
          <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
          <span className="font-mono text-sm uppercase tracking-wider">Назад</span>
        </a>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="flex flex-col gap-12">
      <div className="max-w-4xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="heading-clash text-5xl md:text-6xl leading-tight mb-8 text-white"
        >
          ФОРМУЛА БЕЗ КОМПРОМІСІВ.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-3xl md:text-5xl leading-snug text-text-light/80"
        >
          МЕГАДОЗИ <span className="text-primary font-bold text-glow">ТАУРИНУ</span>, ЧИСТИЙ <span className="text-primary font-bold text-glow">КОФЕЇН</span> ТА МАТРИЦЯ <span className="text-primary font-bold text-glow">BCAA</span> ДЛЯ ВІДНОВЛЕННЯ ПРЯМО НА ПІДХОДІ.
        </motion.p>
      </div>
    </section>
  );
};

const Benefits = () => {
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
      icon: <Crosshair className="text-accent" size={32} />,
      hoverBorder: "hover:border-accent"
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
      icon: <Activity className="text-accent" size={32} />,
      hoverBorder: "hover:border-accent"
    }
  ];

  return (
    <section className="flex flex-col gap-10 py-10">
      <div className="flex flex-col gap-4">
        <h3 className="heading-clash text-3xl max-w-180 text-white">ПЕРЕВАГИ</h3>
        <p className="text-muted text-lg font-normal leading-normal max-w-180">Розроблено для екстремальних навантажень.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`flex flex-1 gap-4 brutal-border bg-surface p-6 flex-col transition-colors ${benefit.hoverBorder}`}
          >
            <div>{benefit.icon}</div>
            <div className="flex flex-col gap-2">
              <h4 className="heading-clash text-xl text-text-light">{benefit.title}</h4>
              <p className="text-muted text-base font-normal leading-relaxed">{benefit.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Products = () => {
  const products = [
    {
      title: "POWERENERGY CLASSIC",
      description: "Базова формула. Безкомпромісна енергія.",
      price: "150 UAH",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAztObMmP2OCq5RYAkWIJ4U2a7UqIG5qmqsM7l10piWkKHvB7lLS8ymeCIPnesr48K-pC53qU7G6Yr48_Ql8dnh7MC5-pHbwGHmqgrCEve5IeHELnmmZV65C_DZWJXhXfkf3RxlHHvFJy7HnVw9Au3t2UCqnoQg5DTs9vcRGZkWvCDSwQTbEU2HWUXQxMC5Id1meU5DL4JWcNwe5PyTowgMkBSB_WdYM0BEa3RJY3I62Wpic5ejj98pzGnqjeMlN2tNp8GUo1FQIaiU",
      accent: "primary",
      isHit: false
    },
    {
      title: "POWERENERGY NEON RUSH",
      description: "+50% Кофеїну. Для найдовших рейдів.",
      price: "150 UAH",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA21YEOtl_kO6l9ULXhnFWJ_ejWRnjZVk6ep2El4fTHzagbCVytRdf1etJUx6GcavXRXtiEOG3IWDxdx9s_C0Rmh5RvlH4WKBp4AOdFJQbHwNvdjioxJ6Daq-EYTrozZv0PIs8NdCkVzKv6Xd4E-uoUYbrium2Hl05Vj6ysBJjIlYIWZjY94aTyK0oc-iYU7cvKXggXbhKlbHo8bACBahjcpNhJtSVZKmNlLPx1jgqfbdP85VnCFJ4VM0VAcr4TTpu-yuIajoTaQ7o0",
      accent: "accent",
      isHit: true
    },
    {
      title: "POWERENERGY VOID",
      description: "Без кофеїну. Тільки фокус та памп для нічних тренувань.",
      price: "150 UAH",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc4q7J_R6u25gCIsV6HRrrLiaVyDWzFTMXcFKYOppy7jUniSOPC7s0MWq7LQySGkg7qoVkqK-x9d_L3panFxlAXZ_w-oKLtutTZGUJ48AWzH-5fXPUmWfBq9ioxsF82lw_t4bVVyUcwVRURR2E6RpZ9fQfGVPgxKBcUMZBnexJmmq_SwnTKwPOEOQgAcS86FgDI2ZIf_9rzlrcSqPvdmNkrVuc-4_mxgKn-ohLWaOb4R4a3PTVbjdGpQS03ZBq2H8WqvbylMIZDK_A",
      accent: "white",
      isHit: false
    }
  ];

  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8 border-b-2 border-muted pb-4">
        <h2 className="heading-clash text-6xl text-white">АРСЕНАЛ</h2>
        <p className="font-mono text-primary tracking-widest uppercase">Обери свій калібр</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {products.map((product, index) => (
          <motion.article 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col w-full max-w-100 brutal-border bg-surface group relative"
          >
            {product.isHit && (
              <div className="absolute -top-4 -right-4 bg-accent text-background-dark font-mono text-xs font-bold px-3 py-1 uppercase z-20 shadow-[2px_2px_0px_#39FF14]">
                Хіт продажу
              </div>
            )}
            <div className="h-100 w-full bg-black p-8 border-b border-muted relative overflow-hidden flex items-center justify-center">
              <div className={`absolute inset-0 bg-linear-to-t from-${product.accent}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <img 
                src={product.image} 
                alt={product.title} 
                className="h-full object-contain filter contrast-125 drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col p-8 gap-6 grow">
              <div className="flex flex-col gap-2">
                <h3 className="heading-clash text-3xl text-white">{product.title}</h3>
                <p className="text-muted text-sm font-body">{product.description}</p>
              </div>
              <div className="mt-auto flex flex-col gap-6">
                <div className="font-mono text-primary text-2xl tracking-tight">
                  {product.price} <span className="text-sm text-muted">/ БАНКА</span>
                </div>
                <button className="brutal-button w-full py-4 font-heading text-lg font-bold text-primary bg-transparent flex justify-center items-center gap-2 group/btn">
                  КУПИТИ
                  <ShoppingCart className="text-lg opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" size={20} />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="w-full max-w-360 mx-auto px-6 md:px-10 py-12 md:py-24 flex flex-col gap-24 md:gap-32">
        <Hero />
        <Benefits />
        <Products />
      </main>
      <footer className="p-10 border-t border-muted/30 text-center text-muted font-mono text-xs uppercase tracking-widest">
        © 2026 PowerEnergy. All rights reserved.
      </footer>
    </div>
  );
}
