"use client";

import React from 'react';
import { HandHelping, Facebook, Twitter, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-orange-600 p-2.5 rounded-xl">
                <HandHelping className="text-white w-6 h-6" />
              </div>
              <span className="font-black text-2xl text-white tracking-tight">DMKS</span>
            </div>
            <p className="leading-relaxed text-lg">
              দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের অবহেলিত মানুষের কল্যাণে কাজ করে। আমাদের লক্ষ্য একটি দারিদ্র্যমুক্ত ও শিক্ষিত সমাজ গঠন।
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <motion.a 
                  key={i} 
                  href="#" 
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-8">দ্রুত লিঙ্ক</h4>
            <ul className="space-y-5">
              {['হোম', 'আমাদের সম্পর্কে', 'লক্ষ্য', 'প্রকল্পসমূহ', 'যোগাযোগ'].map((item) => (
                <li key={item}>
                  <a href="#" className="group flex items-center gap-2 hover:text-orange-500 transition-colors font-bold">
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-8">আমাদের প্রকল্প</h4>
            <ul className="space-y-5">
              {['শিশু শিক্ষা', 'স্বাস্থ্য সচেতনতা', 'নারী উন্নয়ন', 'ত্রাণ বিতরণ', 'পরিবেশ রক্ষা'].map((item) => (
                <li key={item}>
                  <a href="#" className="group flex items-center gap-2 hover:text-orange-500 transition-colors font-bold">
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-8">নিউজলেটার</h4>
            <p className="mb-8 text-lg">আমাদের সর্বশেষ আপডেট পেতে সাবস্ক্রাইব করুন।</p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="আপনার ইমেইল দিন" 
                className="bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 w-full focus:ring-2 focus:ring-orange-600 outline-none transition-all text-white"
              />
              <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl w-full font-black hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                যুক্ত হন
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-sm font-bold tracking-wide">
          <div className="space-y-2 text-center md:text-left">
            <p>© ২০২৪ দুস্থ মানব কল্যাণ সমিতি। সর্বস্বত্ব সংরক্ষিত।</p>
            <p className="text-slate-500">
              Engineered by <a href="https://www.veltrixweb.net.in/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">VeltrixWeb Technologies</a>
            </p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">গোপনীয়তা নীতি</a>
            <a href="#" className="hover:text-white transition-colors">শর্তাবলী</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;