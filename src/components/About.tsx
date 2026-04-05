"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, GraduationCap, HeartPulse } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="w-8 h-8 text-orange-500" />, value: '৫০০০+', label: 'সাহায্যপ্রাপ্ত মানুষ' },
    { icon: <GraduationCap className="w-8 h-8 text-blue-500" />, value: '৫০০+', label: 'শিক্ষার্থী' },
    { icon: <HeartPulse className="w-8 h-8 text-red-500" />, value: '১০০০+', label: 'স্বাস্থ্য সেবা' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1000" 
                alt="Children smiling" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-100 rounded-full -z-0 hidden md:block" />
            <div className="absolute top-1/2 -translate-y-1/2 -left-8 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle2 className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">১০+ বছর</p>
                  <p className="text-sm text-slate-500">অভিজ্ঞতা</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-4">আমাদের সম্পর্কে</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              আমরা বিশ্বাস করি প্রতিটি মানুষের <span className="text-orange-500">মর্যাদার সাথে</span> বাঁচার অধিকার আছে
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              দুস্থ মানব কল্যাণ সমিতি সোনারপুর এলাকায় দীর্ঘ সময় ধরে আর্তমানবতার সেবায় নিয়োজিত। আমরা মূলত শিক্ষা, স্বাস্থ্য এবং সামাজিক সচেতনতা বৃদ্ধির মাধ্যমে একটি সুন্দর সমাজ গড়ার লক্ষ্যে কাজ করছি।
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {stats.map((stat, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="mb-4">{stat.icon}</div>
                  <h4 className="text-2xl font-bold text-slate-900">{stat.value}</h4>
                  <p className="text-slate-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-4">
              {['বিনামূল্যে শিক্ষা উপকরণ বিতরণ', 'স্বাস্থ্য শিবির পরিচালনা', 'শীতবস্ত্র বিতরণ', 'নারী ক্ষমতায়ন প্রকল্প'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                    <CheckCircle2 className="text-white w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;