import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const CupidAnimation: React.FC = () => {
  // Particles for explosion
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    angle: (i * 360) / 20, // Full circle
    dist: 60 + Math.random() * 50, // Explosion radius
    size: 4 + Math.random() * 6,
    color: ['#F43F5E', '#FBBF24', '#FFFFFF'][Math.floor(Math.random() * 3)] // Red, Gold, White
  }));

  // Animation Timings (in seconds)
  const DELAY_START = 0.2; // Time before draw starts
  const DRAW_DURATION = 0.8; // Pulling back the string
  const FLIGHT_DURATION = 0.25; // Arrow flying speed
  const HIT_TIME = DELAY_START + DRAW_DURATION + FLIGHT_DURATION;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-none">
      
      {/* 
        Scene Container 
        - Defines the space for the animation.
        - On mobile: Scaled down to fit width.
      */}
      <div className="relative w-full max-w-[600px] h-[300px] flex items-center justify-center overflow-visible transform scale-[0.6] sm:scale-75 md:scale-100 transition-transform origin-center">

        {/* --- 1. THE BOW (Left Aligned) --- */}
        <motion.div 
            className="absolute left-[10%] top-1/2 -translate-y-1/2 z-20"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
            <svg width="60" height="200" viewBox="0 0 60 200" className="drop-shadow-xl overflow-visible">
                <defs>
                    <linearGradient id="bowGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#5D4037" />
                        <stop offset="50%" stopColor="#8D6E63" />
                        <stop offset="100%" stopColor="#5D4037" />
                    </linearGradient>
                </defs>
                
                {/* The Bow Wood (C Shape) */}
                <motion.path 
                    d="M50,10 C10,50 10,150 50,190" // Standard Curve
                    fill="none"
                    stroke="url(#bowGradient)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    animate={{ 
                        d: [
                            "M50,10 C10,50 10,150 50,190", // Relaxed
                            "M40,10 C-10,50 -10,150 40,190", // Compressed (during draw)
                            "M50,10 C10,50 10,150 50,190"  // Snap back
                        ]
                    }}
                    transition={{
                        times: [0, 0.9, 1], // Sync with arrow draw
                        duration: DRAW_DURATION,
                        delay: DELAY_START,
                        ease: "easeInOut"
                    }}
                />
                
                {/* The Bow String */}
                {/* 
                   Top Point: 50,10
                   Bottom Point: 50,190
                   Mid Point: Pulls back (left) to simulate tension
                */}
                <motion.path 
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="1.5"
                    d="M50,10 L50,100 L50,190" // Relaxed Line
                    animate={{
                        d: [
                            "M50,10 L50,100 L50,190", // Relaxed
                            "M40,10 L-20,100 L40,190", // Pulled Back (Leftwards)
                            "M50,10 L50,100 L50,190"  // Snap
                        ]
                    }}
                    transition={{
                        times: [0, 0.9, 1],
                        duration: DRAW_DURATION,
                        delay: DELAY_START,
                        ease: "easeInOut"
                    }}
                />
            </svg>
        </motion.div>

        {/* --- 2. THE ARROW --- */}
        <motion.div
            className="absolute top-1/2 z-10"
            style={{ 
                marginTop: '-10px', 
                height: '20px',
                transformOrigin: 'center right' // Rotate/Scale from tip?
            }} 
            initial={{ left: '10%', opacity: 0 }} // Start at Bow
            animate={{ 
                left: ['10%', '2%', '50%'], // 1. Start -> 2. Draw Back (Left) -> 3. Shoot to Center (50%)
                opacity: [1, 1, 0] // Hide immediately upon impact
            }}
            transition={{
                duration: DRAW_DURATION + FLIGHT_DURATION,
                times: [0, (DRAW_DURATION / (DRAW_DURATION + FLIGHT_DURATION)), 1],
                delay: DELAY_START,
                ease: ["easeInOut", "easeIn"] // Slow draw, accelerating flight
            }}
        >
             <svg width="120" height="20" viewBox="0 0 120 20" className="drop-shadow-md overflow-visible">
                 <line x1="0" y1="10" x2="100" y2="10" stroke="#5D4037" strokeWidth="4" />
                 
                 {/* Arrow Head (Gold) */}
                 <path d="M100,10 L85,4 L85,16 Z" fill="#F59E0B" /> 
                 
                 {/* Fletching (Red Feathers) */}
                 <path d="M0,10 L15,2 M5,10 L20,2" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
                 <path d="M0,10 L15,18 M5,10 L20,18" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
             </svg>
        </motion.div>

        {/* --- 3. THE HEART (Center Target) --- */}
        <motion.div
             className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 text-rose-500 drop-shadow-2xl"
             initial={{ scale: 0 }}
             animate={{ 
                 scale: [0, 1, 1, 1.4, 1], // Intro -> Wait -> Big Hit -> Settle
                 rotate: [0, 0, 0, -15, 15, 0], // Shake on impact
             }}
             transition={{
                 duration: HIT_TIME + 0.5,
                 times: [0, 0.2, (HIT_TIME / (HIT_TIME + 0.5)), (HIT_TIME / (HIT_TIME + 0.5)) + 0.1, 1]
             }}
        >
             <Heart size={140} fill="currentColor" />
             <div className="absolute top-4 right-4 w-10 h-10 bg-white/30 rounded-full blur-xl"></div>
        </motion.div>

        {/* --- 4. PARTICLE EXPLOSION (On Impact) --- */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 z-30">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full shadow-sm"
                    style={{ backgroundColor: p.color, width: p.size, height: p.size }}
                    initial={{ x: 0, y: 0, scale: 0 }}
                    animate={{ 
                        x: Math.cos(p.angle) * p.dist, 
                        y: Math.sin(p.angle) * p.dist, 
                        scale: [0, 1, 0],
                        opacity: [1, 0]
                    }}
                    transition={{
                        delay: HIT_TIME, // Explode exactly when arrow hits
                        duration: 0.6,
                        ease: "easeOut"
                    }}
                />
            ))}
        </div>

      </div>
    </div>
  );
};

export default CupidAnimation;