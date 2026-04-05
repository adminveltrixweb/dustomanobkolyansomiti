"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { MadeWithDyad } from "@/components/made-with-dyad";
import { motion } from 'framer-motion';
import { BookOpen, HeartPulse, Briefcase } from 'lucide-react';

const Index = () => {
  const missions = [
    { icon: <BookOpen className="w-10 h-10" />, title: 'শিক্ষা', desc: 'অসহায় শিশুদের জন্য মানসম্মত শিক্ষা নিশ্চিত করা।' },
    { icon: <HeartPulse className="w-10 h-10" />, title: 'স্বাস্থ্য', desc: 'বিনামূল্যে চিকিৎসা সেবা ও ঔষধ সরবরাহ করা।' },
    { icon: <Briefcase className="w-10 h-10" />, title: 'উন্নয়ন', desc: 'কর্মসংস্থান সৃষ্টির মাধ্যমে স্বাবলম্বী করে তোলা।' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-600">
      <Navbar />
      <main>
        <Hero />
        <About />
        
        {/* Mission Section */}
        <section id="mission" className="py-32 bg-orange-600 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[120px]" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-5xl mx-auto text-center">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-black mb-10 tracking-tight"
              >
                আমাদের লক্ষ্য ও উদ্দেশ্য
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl opacity-90 leading-relaxed mb-20 max-w-3xl mx-auto font-medium"
              >
                আমরা একটি এমন সমাজ গড়ার স্বপ্ন দেখি যেখানে কোনো শিশু শিক্ষার আলো থেকে বঞ্চিত হবে না, কোনো মানুষ বিনা চিকিৎসায় মারা যাবে না এবং প্রতিটি মানুষ আত্মনির্ভরশীল হয়ে উঠবে।
              </motion.p>
              
              <div className="grid md:grid-cols-3 gap-10">
                {missions.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    whileHover={{ y: -15 }}
                    className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 shadow-2xl transition-all"
                  >
                    <div className="bg-white text-orange-600 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-xl">
                      {item.icon}
                    </div>
                    <h4 className="text-3xl font-black mb-6">{item.title}</h4>
                    <p className="text-lg opacity-80 leading-relaxed font-medium">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <MadeWithDyad />
    </div>
  );
};

export default Index;