"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

const Hero = () => {
  const sentence = "অসহায় মানুষের হাসি ফোটাতে আমাদের পাশে দাঁড়ান";
  const words = sentence.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: 45,
      scale: 0.8,
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Ken Burns Effect */}
      <motion.div 
        initial={{ scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2070" 
          alt="Helping hands" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/70 to-slate-950/90" />
      </motion.div>

      {/* Animated Particles/Glows */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute w-[500px] h-[500px] rounded-full blur-[120px] ${
              i === 0 ? 'bg-orange-600/20 top-0 left-0' : 
              i === 1 ? 'bg-blue-600/20 bottom-0 right-0' : 
              'bg-purple-600/10 top-1/2 left-1/2'
            }`}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-orange-400 text-sm font-black mb-12 backdrop-blur-xl shadow-2xl"
          >
            <Heart size={16} className="fill-orange-500 animate-pulse" />
            মানবতার সেবায় আমরা নিরন্তর
          </motion.div>
          
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-10"
          >
            {words.map((word, index) => (
              <motion.span
                key={index}
                variants={child}
                className={`text-5xl md:text-8xl font-black tracking-tighter ${
                  word === "হাসি" || word === "ফোটাতে" 
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 drop-shadow-[0_0_30px_rgba(234,88,12,0.3)]" 
                  : "text-white"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 mb-16 leading-relaxed max-w-3xl mx-auto font-medium"
          >
            দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের পিছিয়ে পড়া মানুষের শিক্ষা, স্বাস্থ্য এবং মৌলিক অধিকার নিশ্চিত করতে কাজ করে যাচ্ছে।
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          >
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white rounded-2xl px-12 h-20 text-2xl font-black group shadow-[0_20px_50px_rgba(234,88,12,0.4)] transition-all hover:scale-105 active:scale-95">
              আমাদের সাথে যুক্ত হন
              <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 rounded-2xl px-12 h-20 text-2xl font-black backdrop-blur-md transition-all hover:border-white">
              আরও জানুন
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-8 h-14 border-2 border-white/20 rounded-full flex justify-center p-2 backdrop-blur-sm">
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_#ea580c]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;