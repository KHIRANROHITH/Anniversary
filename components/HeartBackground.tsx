import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FloatingHeart {
  id: number;
  x: number;
  scale: number;
  baseDuration: number;
  delay: number;
  sway: number;
  rotation: number;
}

interface HeartBackgroundProps {
  color?: string;
  speed?: number;
}

const HeartBackground: React.FC<HeartBackgroundProps> = ({ color = '#F472B6', speed = 1 }) => {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate random hearts - Increased count for "running" feel
    const newHearts: FloatingHeart[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position %
      scale: 0.3 + Math.random() * 0.7, // Random scale
      baseDuration: 4 + Math.random() * 8, // Faster base duration (4-12s)
      delay: Math.random() * 5, // Random delay
      sway: (Math.random() - 0.5) * 20, // Horizontal sway amount
      rotation: Math.random() * 360, // Random initial rotation
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => {
        // Adjust duration based on speed prop
        const currentDuration = heart.baseDuration / speed;
        
        return (
          <motion.div
            key={heart.id}
            initial={{ 
              y: '110vh', 
              x: `${heart.x}vw`, 
              opacity: 0, 
              scale: 0,
              rotate: heart.rotation 
            }}
            animate={{
              y: '-10vh',
              x: [`${heart.x}vw`, `${heart.x + heart.sway}vw`, `${heart.x}vw`], // Sway effect
              opacity: [0, 0.8, 0.8, 0],
              scale: heart.scale,
              rotate: heart.rotation + 360, // Full rotation while moving up
            }}
            transition={{
              y: {
                duration: currentDuration,
                repeat: Infinity,
                delay: heart.delay,
                ease: "linear",
              },
              x: {
                duration: currentDuration / 2, // Sway faster than rise
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "reverse"
              },
              opacity: {
                duration: currentDuration,
                repeat: Infinity,
                delay: heart.delay,
                times: [0, 0.1, 0.9, 1]
              },
              scale: {
                duration: currentDuration,
                repeat: Infinity,
                delay: heart.delay
              },
              rotate: {
                duration: currentDuration,
                repeat: Infinity,
                delay: heart.delay,
                ease: "linear"
              }
            }}
            className="absolute"
            style={{ color: color }}
          >
            <Heart fill="currentColor" size={40} />
          </motion.div>
        );
      })}
    </div>
  );
};

export default HeartBackground;