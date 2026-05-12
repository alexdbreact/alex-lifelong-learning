"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const HeroEN = ({ onOpenRegister, onOpenInfo }) => {
  const images = [
    '/assets/hero_bg.png',
    '/assets/center_tech.png',
    '/assets/vision_image.png',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative h-[90vh] min-h-[600px] flex items-center justify-center text-center overflow-hidden pt-[80px]">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image 
              src={images[currentIndex]} 
              alt="Hero Background" 
              fill 
              className="object-cover object-center"
              priority={currentIndex === 0}
              quality={80}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-bl from-primary-dark/85 to-accent/60" />

      {/* Content */}
      <div className="container relative z-10 text-white px-4">
        <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight drop-shadow-lg"
        >
          Building the Future Through Knowledge
        </motion.h1>
        
        <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-95"
        >
          Empowerment, Education, and Continuous Development for Everyone
        </motion.p>

        <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
        >
            <button 
                onClick={onOpenRegister}
                className="btn btn-primary bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
                Join for Free
            </button>
            <button 
                onClick={onOpenInfo}
                className="btn border-2 border-white/80 text-white hover:bg-white/10 hover:border-white transition-all"
            >
                Learn More
            </button>
        </motion.div>
      </div>
    </header>
  );
};

export default HeroEN;
