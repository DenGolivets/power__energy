import React from 'react';

interface MarqueeProps {
  text: string;
  color: string;
  reverse?: boolean;
}

const Marquee: React.FC<MarqueeProps> = ({ text, color, reverse = false }) => (
  <div className={`w-full ${color} text-rich-black py-3 overflow-hidden border-y-2 border-current`}>
    <div className="font-display text-2xl font-bold marquee-container">
      <div className={reverse ? "marquee-content-reverse" : "marquee-content"}>
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4 uppercase">{text}</span>
        ))}
      </div>
    </div>
  </div>
);

export default Marquee;
