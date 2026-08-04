import React from 'react';
import { motion } from 'framer-motion';

const mathSymbols = [
  { text: '∫ f(x) dx', x: '10%', y: '15%', size: 'text-2xl md:text-3xl', duration: 15, delay: 0 },
  { text: '∑ x_i', x: '80%', y: '20%', size: 'text-3xl md:text-4xl', duration: 18, delay: 2 },
  { text: 'e^{iπ} + 1 = 0', x: '85%', y: '65%', size: 'text-lg md:text-xl', duration: 22, delay: 1 },
  { text: 'dy/dx', x: '15%', y: '75%', size: 'text-2xl md:text-3xl', duration: 12, delay: 3 },
  { text: 'lim_{x→∞}', x: '5%', y: '45%', size: 'text-xl', duration: 16, delay: 5 },
  { text: '√{b² - 4ac}', x: '90%', y: '40%', size: 'text-xl md:text-2xl', duration: 20, delay: 4 },
  { text: 'sin²θ + cos²θ = 1', x: '45%', y: '8%', size: 'text-lg md:text-xl', duration: 14, delay: 1 },
  { text: 'y = mx + c', x: '75%', y: '85%', size: 'text-xl', duration: 25, delay: 6 },
  { text: '∇ × B', x: '50%', y: '90%', size: 'text-2xl', duration: 17, delay: 2 },
  { text: '[A][B] = [C]', x: '35%', y: '70%', size: 'text-xl md:text-2xl', duration: 19, delay: 4 },
  { text: 'Δy/Δx', x: '70%', y: '50%', size: 'text-lg', duration: 13, delay: 7 },
  { text: 'π ≈ 3.14159', x: '30%', y: '25%', size: 'text-2xl md:text-3xl', duration: 21, delay: 3 }
];

export const MathBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-15">
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-white pointer-events-none" />
      {mathSymbols.map((sym, idx) => (
        <motion.div
          key={idx}
          className={`absolute font-mono font-bold text-primary select-none ${sym.size}`}
          style={{ left: sym.x, top: sym.y }}
          animate={{
            y: [0, -25, 25, 0],
            x: [0, 15, -15, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.7, 0.5, 0.3]
          }}
          transition={{
            duration: sym.duration,
            delay: sym.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          whileHover={{ scale: 1.2, opacity: 1, color: '#ff6b00' }}
        >
          {sym.text}
        </motion.div>
      ))}
    </div>
  );
};

export const MathFormulaGrid: React.FC = () => {
  // A dark section grid overlay of high tech looking math matrix elements
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.03]">
      <div className="w-full h-full grid grid-cols-6 md:grid-cols-12 gap-8 p-4 font-mono text-xs text-white">
        {Array.from({ length: 48 }).map((_, i) => (
          <div key={i} className="flex flex-col space-y-1">
            <span>x = {-i * 2.5}</span>
            <span>y = {Math.sin(i).toFixed(3)}</span>
            <span>λ_max</span>
          </div>
        ))}
      </div>
    </div>
  );
};
