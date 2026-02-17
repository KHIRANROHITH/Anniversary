import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppStep, FavoriteChoice } from './types';
import { APP_CONFIG } from './config';
import HeartBackground from './components/HeartBackground';
import Confetti from './components/Confetti';
import { Heart, User, Users, Edit, ArrowLeft, Settings, X, Sparkles, Camera, Star, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.INTRO);
  const [choice, setChoice] = useState<FavoriteChoice>(FavoriteChoice.NONE);
  
  // Image State (Initialized from Config)
  const [introImage, setIntroImage] = useState<string>(APP_CONFIG.images.intro);
  const [resultImage, setResultImage] = useState<string>("");
  
  const [quote, setQuote] = useState<string>("");
  
  // Customization State
  const [heartColor, setHeartColor] = useState('#F472B6'); // Default Pink
  const [animSpeed, setAnimSpeed] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  
  // File Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<'INTRO' | 'RESULT'>('INTRO');
  
  // State for the "Both" button prank
  const [bothBtnPosition, setBothBtnPosition] = useState({ x: 0, y: 0, rotate: 0 });
  const [bothBtnText, setBothBtnText] = useState("Both");

  const colors = [
    { name: 'Rose', value: '#F43F5E' },
    { name: 'Pink', value: '#F472B6' },
    { name: 'Purple', value: '#A855F7' },
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Gold', value: '#EAB308' },
  ];

  const handleStart = () => {
    setStep(AppStep.QUESTION);
  };

  const handleChoice = (selected: FavoriteChoice) => {
    setChoice(selected);
    // Set default image based on selection from the config object
    setResultImage(selected === FavoriteChoice.SON 
        ? APP_CONFIG.images.son
        : APP_CONFIG.images.daughter);
    
    // Select a random quote from config
    const randomQuote = APP_CONFIG.quotes[Math.floor(Math.random() * APP_CONFIG.quotes.length)];
    setQuote(randomQuote);

    setStep(AppStep.RESULT);
  };

  // Trigger the hidden file input
  const triggerFileUpload = (target: 'INTRO' | 'RESULT') => {
    setUploadTarget(target);
    fileInputRef.current?.click();
  };

  // Handle file selection
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result as string;
            if (uploadTarget === 'INTRO') {
                setIntroImage(result);
            } else {
                setResultImage(result);
            }
        };
        reader.readAsDataURL(file);
    }
    // Reset value so same file can be selected again
    if (event.target) event.target.value = '';
  };

  const handleBack = () => {
    setStep(AppStep.QUESTION);
    // Reset prank button state
    setBothBtnText("Both");
    setBothBtnPosition({ x: 0, y: 0, rotate: 0 });
  };
  
  const handleReset = () => {
    setStep(AppStep.INTRO);
    setChoice(FavoriteChoice.NONE);
    setResultImage("");
    setIntroImage(APP_CONFIG.images.intro);
    setBothBtnText("Both");
    setBothBtnPosition({ x: 0, y: 0, rotate: 0 });
    setShowSettings(false);
  };

  const handleBothInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    // Playful text cycling
    setBothBtnText(prev => {
        const phrases = ["Nope!", "Too slow!", "Missed me!", "Try again!", "Oops!"];
        // Pick random if already changed from 'Both'
        if (prev === "Both") return "Nope!";
        return phrases[Math.floor(Math.random() * phrases.length)];
    });
    
    // Calculate boundaries - Increased range and randomness for "challenging" behavior
    const isMobile = window.innerWidth < 768;
    const xRange = isMobile ? 80 : 300; // Safe range
    const yRange = isMobile ? 100 : 200; 
    
    const newX = (Math.random() - 0.5) * xRange * 2;
    const newY = (Math.random() - 0.5) * yRange * 2;
    const newRotate = (Math.random() - 0.5) * 45; 
    
    setBothBtnPosition({ x: newX, y: newY, rotate: newRotate });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-100 font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-noise"></div>
      
      <HeartBackground color={heartColor} speed={animSpeed} />

      {/* Settings Button */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowSettings(true)}
        className="fixed top-4 right-4 md:top-6 md:right-6 z-40 p-2 md:p-3 bg-white/60 backdrop-blur-md hover:bg-white border border-white/50 rounded-full text-rose-500 hover:text-rose-600 transition-colors shadow-lg group"
        title="Customize Celebration"
      >
        <Settings className="w-5 h-5 md:w-6 md:h-6" />
      </motion.button>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-md p-4"
                onClick={() => setShowSettings(false)}
            >
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl w-full max-w-sm relative border border-white/50 ring-1 ring-black/5"
                    onClick={(e) => e.stopPropagation()}
                >
                    <motion.button 
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowSettings(false)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors bg-gray-100 rounded-full p-1"
                    >
                        <X size={20} />
                    </motion.button>
                    
                    <h3 className="text-2xl font-handwriting font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Sparkles size={20} className="text-yellow-400" /> 
                        Customize Vibes
                    </h3>
                    
                    <div className="mb-8">
                        <label className="block text-sm text-gray-600 mb-3 font-bold uppercase tracking-wider">Heart Color</label>
                        <div className="flex gap-3 justify-center">
                            {colors.map((c) => (
                                <motion.button
                                    key={c.name}
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setHeartColor(c.value)}
                                    className={`w-10 h-10 rounded-full border-4 shadow-sm transition-colors ${heartColor === c.value ? 'border-gray-800 shadow-md' : 'border-white'}`}
                                    style={{ backgroundColor: c.value }}
                                    title={c.name}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm text-gray-600 mb-3 font-bold uppercase tracking-wider flex justify-between">
                            <span>Hearts Speed</span>
                            <span className="text-rose-500 bg-rose-50 px-2 rounded-md">{animSpeed}x</span>
                        </label>
                        <input 
                            type="range" 
                            min="0.5" 
                            max="3" 
                            step="0.5"
                            value={animSpeed}
                            onChange={(e) => setAnimSpeed(parseFloat(e.target.value))}
                            className="w-full accent-rose-500 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-2 font-semibold">
                            <span>Relaxed</span>
                            <span>Energetic</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleReset}
                            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-rose-100 text-gray-600 hover:text-rose-600 py-3 rounded-xl transition-colors font-semibold"
                        >
                            <RotateCcw size={18} />
                            Reset to Start
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
            
            {/* INTRO STEP */}
            {step === AppStep.INTRO && (
            <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                className="relative bg-white/80 backdrop-blur-lg p-4 md:p-8 rounded-[2rem] shadow-[0_15px_50px_-15px_rgba(0,0,0,0.1)] w-full max-w-lg text-center border border-white/60 ring-4 ring-rose-50 mx-2"
            >
                <Confetti />
                
                <motion.div 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block mb-2 px-3 py-1 bg-rose-100 text-rose-600 rounded-full text-xs md:text-sm font-bold tracking-wide uppercase shadow-sm"
                >
                    Milestone Celebration
                </motion.div>

                <h1 className="text-2xl md:text-5xl font-handwriting text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 mb-3 md:mb-5 drop-shadow-sm p-1 leading-normal">
                    {APP_CONFIG.texts.title}
                </h1>
                
                <div className="relative w-full aspect-[4/3] bg-white p-2 md:p-3 shadow-lg rounded-xl transform rotate-1 hover:rotate-0 transition-transform duration-500 mb-5 md:mb-6 mx-auto max-w-sm group">
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                        <img 
                            src={introImage} 
                            alt="Family" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 flex items-end justify-center pb-3 md:pb-4 pointer-events-none">
                            <p className="text-white font-handwriting text-lg md:text-2xl drop-shadow-md">
                                {APP_CONFIG.texts.photoCaption}
                            </p>
                        </div>
                        
                        {/* Change Photo Overlay for Intro */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => triggerFileUpload('INTRO')}
                                className="bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                                title="Change Photo"
                            >
                                <Camera size={18} />
                            </motion.button>
                        </div>
                    </div>
                    {/* Decorative pin */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-300 rounded-full shadow-inner border border-gray-400 z-20"></div>
                </div>
                
                <p className="text-gray-600 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed font-light px-2">
                    {APP_CONFIG.texts.introMessage}
                </p>
                
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStart}
                    className="group relative bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold py-3 md:py-3.5 px-6 md:px-8 rounded-full text-base md:text-lg shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 transition-all flex items-center justify-center mx-auto gap-2 overflow-hidden w-full md:w-auto"
                >
                    {/* Shimmer Effect */}
                    <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear", repeatDelay: 1 }}
                        className="absolute inset-0 bg-white/30 transform -skew-x-12 w-full"
                    />
                    <Heart fill="white" className="w-4 h-4 md:w-5 md:h-5 group-hover:animate-pulse z-10" />
                    <span className="z-10">{APP_CONFIG.texts.startButton}</span>
                </motion.button>
            </motion.div>
            )}

            {/* QUESTION STEP */}
            {step === AppStep.QUESTION && (
            <motion.div
                key="question"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="flex flex-col items-center justify-center w-full max-w-4xl px-2"
            >
                <div className="text-center mb-6 md:mb-16 relative w-full">
                     <motion.div 
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute -top-4 -right-4 md:-top-8 md:-right-8 text-yellow-400"
                     >
                         <Sparkles className="w-8 h-8 md:w-12 md:h-12" />
                     </motion.div>
                    <h2 className="text-3xl md:text-6xl font-handwriting text-gray-800 drop-shadow-sm leading-tight">
                        {APP_CONFIG.texts.questionTitle}
                    </h2>
                    <p className="text-lg md:text-xl text-gray-500 mt-2 font-light">
                        {APP_CONFIG.texts.questionSubtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-3xl">
                {/* Son Button */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(FavoriteChoice.SON)}
                    className="group relative bg-white/80 hover:bg-white backdrop-blur-md border border-blue-100 p-6 md:p-8 rounded-[2rem] shadow-2xl hover:shadow-blue-200/50 flex flex-col items-center gap-4 md:gap-6 transition-all duration-300 overflow-hidden w-full"
                >
                    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-300 to-cyan-300"></div>
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors"></div>
                    
                    <div className="relative w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ring-4 ring-white">
                        <User className="w-10 h-10 md:w-14 md:h-14" />
                    </div>
                    
                    <div className="text-center relative z-10">
                        <span className="block text-2xl md:text-3xl font-bold text-gray-800 mb-1 md:mb-2 group-hover:text-blue-600 transition-colors">
                            {APP_CONFIG.texts.sonBtnTitle}
                        </span>
                        <span className="inline-block px-3 py-1 bg-blue-50 text-blue-400 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase">
                            {APP_CONFIG.texts.sonBtnSubtitle}
                        </span>
                    </div>
                </motion.button>

                {/* Daughter Button */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(FavoriteChoice.DAUGHTER)}
                    className="group relative bg-white/80 hover:bg-white backdrop-blur-md border border-pink-100 p-6 md:p-8 rounded-[2rem] shadow-2xl hover:shadow-pink-200/50 flex flex-col items-center gap-4 md:gap-6 transition-all duration-300 overflow-hidden w-full"
                >
                    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-pink-300 to-rose-300"></div>
                    <div className="absolute -left-10 -top-10 w-32 h-32 bg-pink-50 rounded-full blur-2xl group-hover:bg-pink-100 transition-colors"></div>

                    <div className="relative w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ring-4 ring-white">
                        <User className="w-10 h-10 md:w-14 md:h-14" />
                    </div>
                    
                    <div className="text-center relative z-10">
                        <span className="block text-2xl md:text-3xl font-bold text-gray-800 mb-1 md:mb-2 group-hover:text-pink-600 transition-colors">
                            {APP_CONFIG.texts.daughterBtnTitle}
                        </span>
                        <span className="inline-block px-3 py-1 bg-pink-50 text-pink-400 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase">
                            {APP_CONFIG.texts.daughterBtnSubtitle}
                        </span>
                    </div>
                </motion.button>
                </div>

                {/* The Trick "Both" Button */}
                <div className="relative h-32 md:h-40 w-full flex justify-center mt-6 md:mt-10 overflow-visible">
                    <motion.button
                        animate={{ 
                            x: bothBtnPosition.x, 
                            y: bothBtnPosition.y,
                            rotate: bothBtnPosition.rotate
                        }}
                        transition={{ 
                            type: "spring", 
                            stiffness: 1200, 
                            damping: 15,
                            mass: 0.1
                        }}
                        onMouseEnter={handleBothInteraction}
                        onClick={handleBothInteraction}
                        onTouchStart={handleBothInteraction}
                        className="absolute group bg-white/80 hover:bg-white backdrop-blur-md border border-purple-100 p-1 rounded-full shadow-xl hover:shadow-purple-200/50 transition-all duration-75 z-20 cursor-pointer select-none"
                    >
                         <div className={`px-6 py-2 rounded-full transition-colors flex items-center gap-2 ${bothBtnText === "Both" ? "bg-purple-50 text-purple-600" : "bg-red-50 text-red-500"}`}>
                            {bothBtnText === "Both" ? <Users size={18} /> : <X size={18} />}
                            <span className="font-bold text-sm md:text-base whitespace-nowrap">
                                {bothBtnText}
                            </span>
                        </div>
                    </motion.button>
                </div>
                <p className="mt-8 text-gray-400 text-xs md:text-sm italic">
                    {APP_CONFIG.texts.hint}
                </p>
            </motion.div>
            )}

            {/* RESULT STEP */}
            {step === AppStep.RESULT && (
            <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-2xl px-4"
            >
                 {/* Back Button */}
                 <motion.button
                    whileHover={{ scale: 1.1, x: -5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleBack}
                    className="absolute -top-12 left-0 md:top-0 md:-left-16 z-20 p-2 md:p-3 bg-white hover:bg-rose-50 text-rose-400 hover:text-rose-600 rounded-full shadow-lg transition-all"
                    title="Go Back"
                 >
                    <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                 </motion.button>

                <div className="bg-white p-4 md:p-8 rounded-sm shadow-2xl transform rotate-1 border-[6px] md:border-8 border-white ring-1 ring-gray-200 max-w-lg mx-auto relative">
                    {/* Tapes with realistic translucency */}
                    <div className="absolute -top-3 md:-top-5 left-1/2 -translate-x-1/2 w-24 md:w-32 h-8 md:h-10 bg-rose-300/40 backdrop-blur-[2px] rotate-2 shadow-sm z-10 border-l border-r border-white/20"></div>
                    <div className="absolute -bottom-3 md:-bottom-5 left-1/2 -translate-x-1/2 w-24 md:w-32 h-8 md:h-10 bg-rose-300/40 backdrop-blur-[2px] -rotate-1 shadow-sm z-10 border-l border-r border-white/20"></div>

                    {/* Image Area - Polaroid Style with Texture Overlay */}
                    <div className="bg-gray-100 w-full aspect-[4/5] md:aspect-square mb-4 md:mb-6 shadow-inner relative group overflow-hidden">
                        {/* Paper texture overlay for the photo */}
                        <div className="absolute inset-0 bg-noise opacity-[0.1] z-10 pointer-events-none mix-blend-overlay"></div>
                        
                        <img 
                            src={resultImage}
                            alt="The Favorite" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        
                        {/* Change Photo Overlay */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => triggerFileUpload('RESULT')}
                                className="bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                            >
                                <Camera size={20} />
                            </motion.button>
                        </div>
                    </div>

                    {/* Handwritten Caption */}
                    <div className="text-center pb-2 relative">
                        <p className="font-handwriting text-2xl md:text-5xl text-gray-800 mb-2">
                            Our Favorite: <span className={`${choice === FavoriteChoice.SON ? 'text-blue-600' : 'text-pink-600'} font-bold`}>
                                {choice === FavoriteChoice.SON ? 'The Son!' : 'The Daughter!'}
                            </span>
                        </p>
                        <div className="flex justify-center gap-1 text-yellow-400 mb-4">
                            <Star className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                            <Star className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                            <Star className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                            <Star className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                            <Star className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                        </div>
                        <p className="text-gray-500 font-handwriting text-lg md:text-xl">
                            "{quote}"
                        </p>
                    </div>
                </div>

                <div className="mt-8 md:mt-12 text-center">
                    <p className="text-rose-800/60 font-medium text-xs md:text-sm uppercase tracking-widest">
                        Happy 21st Anniversary
                    </p>
                </div>
            </motion.div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;