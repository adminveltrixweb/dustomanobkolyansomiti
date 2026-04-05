"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, HandHelping, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2070" 
          alt="Helping hands" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-bold mb-8 border border-orange-500/30 backdrop-blur-sm"
            >
              <Sparkles size={16} className="animate-pulse" />
              মানবতার সেবায় আমরা নিরন্তর
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tight"
            >
              অসহায় মানুষের মুখে <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">হাসি ফোটাতে</span> <br />
              আমাদের পাশে দাঁড়ান
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-2xl font-medium"
            >
              দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের পিছিয়ে পড়া মানুষের শিক্ষা, স্বাস্থ্য এবং মৌলিক অধিকার নিশ্চিত করতে কাজ করে যাচ্ছে।
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white rounded-2xl px-10 h-16 text-xl font-bold group shadow-2xl shadow-orange-500/20 transition-all hover:scale-105">
                আমাদের সাথে যুক্ত হন
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 rounded-2xl px-10 h-16 text-xl font-bold backdrop-blur-sm transition-all hover:border-white">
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
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs font-bold uppercase tracking-widest">স্ক্রোল করুন</span>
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