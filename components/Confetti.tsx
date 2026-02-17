import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const colors = ['#F43F5E', '#ec4899', '#8b5cf6', '#eab308', '#3b82f6'];

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<any[]>([]);

  useEffect(() => {
    const newPieces = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal start
      y: -20 - Math.random() * 50, // Start above screen
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random(),
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
    }));
    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: `${p.y}vh`, x: `${p.x}vw`, rotate: p.rotation, scale: p.scale, opacity: 1 }}
          animate={{ 
            y: '120vh', 
            rotate: p.rotation + 360 + Math.random() * 180,
            x: [`${p.x}vw`, `${p.x + (Math.random() - 0.5) * 10}vw`, `${p.x}vw`] // Gentle sway
          }}
          transition={{ 
            y: { duration: p.duration, ease: 'linear', repeat: Infinity, delay: p.delay },
            rotate: { duration: p.duration, ease: 'linear', repeat: Infinity, delay: p.delay },
            x: { duration: p.duration / 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute w-3 h-4 rounded-sm shadow-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  );
};

export default Confetti;