import React from "react";
import { motion } from "motion/react";
import VideoSequencer from "../common/VideoSequencer";
import { Power, Activity, Terminal, ShieldAlert } from "lucide-react";

const ManifestoSection: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="relative w-full h-[80vh] md:h-screen min-h-150 overflow-hidden flex items-center justify-center"
    >
      {/* SEAMLESS VIDEO BACKGROUND */}
      <VideoSequencer />

      {/* RE-RENDERED CRISP LOGO OVERLAY */}
      <div className="relative z-40 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, letterSpacing: "0.5em" }}
          whileInView={{ opacity: 1, scale: 1, letterSpacing: "0.1em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-0.5 w-12 md:w-32 bg-primary/50" />
            <span className="font-mono text-primary text-xs md:text-sm tracking-[0.4em] uppercase">
              Phase_01: Manifest
            </span>
            <div className="h-0.5 w-12 md:w-32 bg-primary/50" />
          </div>

          <h2 className="font-display text-[60px] md:text-[120px] font-black leading-none text-white tracking-tighter uppercase drop-shadow-[0_0_30px_rgba(60,249,26,0.5)]">
            POWER <span className="text-neon-cyan italic">ENERGY</span>
          </h2>

          <p className="max-w-xl mx-auto font-mono text-white/60 text-sm md:text-base leading-relaxed uppercase tracking-wide bg-black/40 backdrop-blur-sm p-4 border-l-4 border-primary mt-6">
            ЦЕ БІЛЬШЕ, НІЖ ЕНЕРГЕТИК. ЦЕ ЦИФРОВЕ ПАЛИВО ДЛЯ ТИХ, ХТО ЗЛАМАВ
            МАТРИЦЮ. БЕЗКОМПРОМІСНА ПОТУЖНІСТЬ. ЛАЗЕРНИЙ ФОКУС. ВАШ НОВИЙ
            СТАНДАРТ.
          </p>
        </motion.div>
      </div>

      {/* TOP LEFT STATUS LOG */}
      <div className="absolute top-12 left-12 z-50 hidden lg:flex flex-col gap-4 font-mono text-[10px] text-primary/70 uppercase">
        <div className="flex items-center gap-2">
          <Activity className="w-3 h-3 animate-pulse" />
          <span>Core_temp: 36.6°C</span>
        </div>
        <div className="flex items-center gap-2">
          <Power className="w-3 h-3" />
          <span>React_cycle: 100%</span>
        </div>
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3" />
          <span>Buffer: Optimized</span>
        </div>
      </div>

      {/* WATERMARK MASK (BOTTOM RIGHT HUD) */}
      <div className="absolute bottom-12 right-12 z-50 bg-black/60 backdrop-blur-xl border border-white/10 p-6 min-w-60 flex flex-col gap-3">
        <div className="flex items-center justify-between text-primary font-mono text-[10px] border-b border-primary/20 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            <span>ENCRYPTED_SIGNAL</span>
          </div>
          <span className="animate-pulse">● LIVE</span>
        </div>

        <div className="flex flex-col gap-1 font-mono text-[9px] text-white/50 lowercase">
          <div>// scanning... [OK]</div>
          <div>// bypass_watermark: active</div>
          <div>// stability: 99.8%</div>
        </div>

        <div className="mt-4 flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-gray-500 text-[8px] uppercase">
              Coordinates
            </span>
            <span className="text-white text-[10px] font-bold">
              50.4501 N 30.5234 E
            </span>
          </div>
          <div className="w-12 h-12 border-2 border-primary/20 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 scanner-line opacity-50" />
            <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* CORNER ACCENTS */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-primary/20 m-6 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-primary/20 m-6 pointer-events-none" />
    </section>
  );
};

export default ManifestoSection;
