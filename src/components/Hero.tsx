"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, HeartHandshake } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2070" 
          alt="Helping hands" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold mb-6 border border-orange-500/30">
              <HeartHandshake size={16} />
              মানবতার সেবায় আমরা
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              অসহায় মানুষের মুখে <span className="text-orange-500">হাসি ফোটাতে</span> আমাদের পাশে দাঁড়ান
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের পিছিয়ে পড়া মানুষের শিক্ষা, স্বাস্থ্য এবং মৌলিক অধিকার নিশ্চিত করতে কাজ করে যাচ্ছে।
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 h-14 text-lg group">
                আমাদের সাথে যুক্ত হন
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 rounded-full px-8 h-14 text-lg">
                আরও জানুন
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

export default Hero;