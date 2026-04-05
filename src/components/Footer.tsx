"use client";

import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-2 rounded-full">
                <Heart className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-2xl text-white">DMKS</span>
            </div>
            <p className="leading-relaxed">
              দুস্থ মানব কল্যাণ সমিতি একটি অলাভজনক সংস্থা যা সমাজের অবহেলিত মানুষের কল্যাণে কাজ করে। আমাদের লক্ষ্য একটি দারিদ্র্যমুক্ত ও শিক্ষিত সমাজ গঠন।
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">দ্রুত লিঙ্ক</h4>
            <ul className="space-y-4">
              {['হোম', 'আমাদের সম্পর্কে', 'লক্ষ্য', 'প্রকল্পসমূহ', 'যোগাযোগ'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-orange-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">আমাদের প্রকল্প</h4>
            <ul className="space-y-4">
              {['শিশু শিক্ষা', 'স্বাস্থ্য সচেতনতা', 'নারী উন্নয়ন', 'ত্রাণ বিতরণ', 'পরিবেশ রক্ষা'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-orange-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">নিউজলেটার</h4>
            <p className="mb-6">আমাদের সর্বশেষ আপডেট পেতে সাবস্ক্রাইব করুন।</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="ইমেইল দিন" 
                className="bg-slate-800 border-none rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                যুক্ত হন
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:row justify-between items-center gap-4 text-sm">
          <p>© ২০২৪ দুস্থ মানব কল্যাণ সমিতি। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">গোপনীয়তা নীতি</a>
            <a href="#" className="hover:text-white">শর্তাবলী</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;