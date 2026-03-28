import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative w-full border-b-2 border-neon-green bg-[#111111] mb-4 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 bg-[#111111] hover:bg-gray-900 transition-colors text-left"
      >
        <h3 className="font-display text-xl md:text-2xl font-bold text-white uppercase leading-tight pr-8">
          {question}
        </h3>
        {isOpen ? (
          <Minus className="text-neon-cyan w-8 h-8 shrink-0" />
        ) : (
          <Plus className="text-neon-green w-8 h-8 shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-6 pt-0 text-gray-300 font-sans text-lg border-t border-gray-800 bg-rich-black">
              <p className="mt-4">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQItem;
