"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, HeartPulse, Users, CloudRain, TreePine, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: 'শিশু শিক্ষা প্রকল্প',
      desc: 'সুবিধাবঞ্চিত শিশুদের জন্য মানসম্মত প্রাথমিক শিক্ষা এবং শিক্ষা উপকরণ নিশ্চিত করা।',
      icon: <BookOpen className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
      color: 'bg-blue-500'
    },
    {
      title: 'স্বাস্থ্য সচেতনতা',
      desc: 'গ্রামাঞ্চলে বিনামূল্যে স্বাস্থ্য পরীক্ষা এবং প্রয়োজনীয় ঔষধ সরবরাহ নিশ্চিত করা।',
      icon: <HeartPulse className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800',
      color: 'bg-red-500'
    },
    {
      title: 'নারী উন্নয়ন',
      desc: 'নারীদের হস্তশিল্প ও সেলাই প্রশিক্ষণের মাধ্যমে স্বাবলম্বী করে গড়ে তোলা।',
      icon: <Users className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
      color: 'bg-purple-500'
    },
    {
      title: 'ত্রাণ ও দুর্যোগ ব্যবস্থাপনা',
      desc: 'বন্যা ও প্রাকৃতিক দুর্যোগে ক্ষতিগ্রস্ত মানুষের পাশে জরুরি খাদ্য ও বস্ত্র নিয়ে দাঁড়ানো।',
      icon: <CloudRain className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800',
      color: 'bg-orange-500'
    },
    {
      title: 'পরিবেশ রক্ষা',
      desc: 'বৃক্ষরোপণ অভিযান এবং প্লাস্টিক দূষণ রোধে জনসচেতনতা তৈরি করা।',
      icon: <TreePine className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800',
      color: 'bg-green-500'
    }
  ];

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-orange-600 font-black tracking-[0.2em] uppercase text-sm mb-4"
            >
              আমাদের প্রকল্পসমূহ
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-black text-slate-900 leading-tight"
            >
              সমাজের ইতিবাচক পরিবর্তনে <br /> আমাদের <span className="text-orange-600">পদক্ষেপ</span>
            </motion.h3>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" className="rounded-full px-8 h-14 border-slate-200 font-bold hover:bg-slate-50">
              সব প্রকল্প দেখুন
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15 }}
              className="group relative bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`absolute top-6 right-6 w-14 h-14 ${project.color} text-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform`}>
                  {project.icon}
                </div>
              </div>
              
              <div className="p-10">
                <h4 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {project.title}
                </h4>
                <p className="text-slate-600 leading-relaxed mb-8 font-medium">
                  {project.desc}
                </p>
                <button className="flex items-center gap-2 text-orange-600 font-bold group/btn">
                  বিস্তারিত জানুন
                  <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;