"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { HandHelping } from 'lucide-react';

const LoadingScreen = () => {
  const letters = "DMKS".split("");

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)",
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  const letterVariants = {
    initial: { y: 20, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ripple Background Effects */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: [1, 2.5], 
              opacity: [0.15, 0] 
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 1,
              ease: "easeOut"
            }}
            className="absolute w-64 h-64 border border-orange-500/30 rounded-full"
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center z-10">
        {/* Floating Icon */}
        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-10"
        >
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-6 rounded-[2.5rem] shadow-[0_0_50px_rgba(234,88,12,0.3)]">
            <HandHelping className="text-white w-14 h-14" />
          </div>
        </motion.div>

        {/* Staggered Text Animation */}
        <div className="flex gap-2 mb-4">
          {letters.map((char, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="text-4xl md:text-5xl font-black text-white tracking-tighter"
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Subtitle with blinking dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-1"
        >
          <span className="text-slate-500 font-bold text-sm uppercase tracking-[0.4em]">
            মানবতার সেবায়
          </span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-orange-500 font-black"
          >
            ...
          </motion.span>
        </motion.div>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;