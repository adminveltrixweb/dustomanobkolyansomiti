"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, GraduationCap, HeartPulse, Award } from 'lucide-react';
import { cn } from "@/lib/utils";

const About = () => {
  const stats = [
    { icon: <Users className="w-8 h-8 text-orange-500" />, value: '৫০০০+', label: 'সাহায্যপ্রাপ্ত মানুষ', color: 'bg-orange-50' },
    { icon: <GraduationCap className="w-8 h-8 text-blue-500" />, value: '৫০০+', label: 'শিক্ষার্থী', color: 'bg-blue-50' },
    { icon: <HeartPulse className="w-8 h-8 text-red-500" />, value: '১০০০+', label: 'স্বাস্থ্য সেবা', color: 'bg-red-50' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)]">
              <img 
                src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1000" 
                alt="Children smiling" 
                className="w-full h-auto hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-5">
                <div className="bg-green-500 p-4 rounded-2xl shadow-lg shadow-green-200">
                  <Award className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="text-3xl font-black text-slate-900">১০+ বছর</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">গৌরবময় পথচলা</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-orange-600 font-black tracking-[0.2em] uppercase text-sm mb-6">আমাদের সম্পর্কে</motion.h2>
            <motion.h3 variants={itemVariants} className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.15]">
              আমরা বিশ্বাস করি প্রতিটি মানুষের <span className="text-orange-600">মর্যাদার সাথে</span> বাঁচার অধিকার আছে
            </motion.h3>
            <motion.p variants={itemVariants} className="text-slate-600 text-xl mb-12 leading-relaxed font-medium">
              দুস্থ মানব কল্যাণ সমিতি সোনারপুর এলাকায় দীর্ঘ সময় ধরে আর্তমানবতার সেবায় নিয়োজিত। আমরা মূলত শিক্ষা, স্বাস্থ্য এবং সামাজিক সচেতনতা বৃদ্ধির মাধ্যমে একটি সুন্দর সমাজ গড়ার লক্ষ্যে কাজ করছি।
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className={cn("p-8 rounded-[2rem] transition-all border border-transparent hover:border-slate-100 hover:shadow-xl", stat.color)}
                >
                  <div className="mb-6 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm">{stat.icon}</div>
                  <h4 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h4>
                  <p className="text-slate-500 font-bold text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['বিনামূল্যে শিক্ষা উপকরণ বিতরণ', 'স্বাস্থ্য শিবির পরিচালনা', 'শীতবস্ত্র বিতরণ', 'নারী ক্ষমতায়ন প্রকল্প'].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-orange-600 transition-colors duration-300">
                  <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center group-hover:bg-white">
                    <CheckCircle2 className="text-white w-4 h-4 group-hover:text-orange-600" />
                  </div>
                  <span className="text-slate-800 font-bold group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;