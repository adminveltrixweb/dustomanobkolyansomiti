"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      }
    }
  };

  const textRevealVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1] // Custom cubic-bezier for smooth "out" effect
      }
    }
  };

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Parallax-like Scale */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2070" 
          alt="Helping hands" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/85 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeInVariants}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-orange-400 text-sm font-bold mb-8 border border-white/20 backdrop-blur-md shadow-xl"
            >
              <Sparkles size={16} className="animate-pulse" />
              মানবতার সেবায় আমরা নিরন্তর
            </motion.div>
            
            <div className="space-y-2 mb-8">
              <div className="overflow-hidden">
                <motion.h1 
                  variants={textRevealVariants}
                  className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter"
                >
                  অসহায় মানুষের
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1 
                  variants={textRevealVariants}
                  className="text-5xl md:text-7xl font-black leading-tight tracking-tighter"
                >
                  <span className="relative inline-block">
                    <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">হাসি ফোটাতে</span>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 1.8, duration: 0.8, ease: "circOut" }}
                      className="absolute bottom-2 left-0 h-4 bg-orange-500/20 -z-10 rounded-full"
                    />
                  </span>
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1 
                  variants={textRevealVariants}
                  className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter"
                >
                  আমাদের পাশে দাঁড়ান
                </motion.h1>
              </div>
            </div>
            
            <motion.p 
              variants={fadeInVariants}
              className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-2xl font-medium"
            >
              দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের পিছিয়ে পড়া মানুষের শিক্ষা, স্বাস্থ্য এবং মৌলিক অধিকার নিশ্চিত করতে কাজ করে যাচ্ছে।
            </motion.p>
            
            <motion.div 
              variants={fadeInVariants}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white rounded-2xl px-10 h-16 text-xl font-bold group shadow-[0_20px_50px_rgba(234,88,12,0.3)] transition-all hover:scale-105 active:scale-95">
                আমাদের সাথে যুক্ত হন
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 rounded-2xl px-10 h-16 text-xl font-bold backdrop-blur-md transition-all hover:border-white">
                আরও জানুন
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-orange-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;