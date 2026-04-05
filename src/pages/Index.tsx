"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LoadingScreen from '@/components/LoadingScreen';
import { MadeWithDyad } from "@/components/made-with-dyad";
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { BookOpen, HeartPulse, Briefcase, Sparkles } from 'lucide-react';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const missions = [
    { icon: <BookOpen className="w-10 h-10" />, title: 'শিক্ষা', desc: 'অসহায় শিশুদের জন্য মানসম্মত শিক্ষা নিশ্চিত করা।', color: 'from-blue-500 to-cyan-400' },
    { icon: <HeartPulse className="w-10 h-10" />, title: 'স্বাস্থ্য', desc: 'বিনামূল্যে চিকিৎসা সেবা ও ঔষধ সরবরাহ করা।', color: 'from-red-500 to-pink-400' },
    { icon: <Briefcase className="w-10 h-10" />, title: 'উন্নয়ন', desc: 'কর্মসংস্থান সৃষ্টির মাধ্যমে স্বাবলম্বী করে তোলা।', color: 'from-orange-500 to-yellow-400' }
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-600">
        {/* Scroll Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1.5 bg-orange-600 origin-left z-[60]"
          style={{ scaleX }}
        />

        <Navbar />
        <main>
          <Hero />
          <About />
          
          {/* Mission Section */}
          <section id="mission" className="py-32 bg-slate-950 text-white overflow-hidden relative">
            {/* Animated Background Glows */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]" 
            />
            <motion.div 
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-[120px]" 
            />
            
            <div className="container mx-auto px-6 relative z-10">
              <div className="max-w-5xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-orange-400 text-sm font-bold mb-6"
                >
                  <Sparkles size={14} />
                  আমাদের লক্ষ্য
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-5xl md:text-8xl font-black mb-10 tracking-normal leading-tight"
                >
                  আমাদের লক্ষ্য ও উদ্দেশ্য
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-xl md:text-2xl text-slate-400 leading-relaxed mb-24 max-w-3xl mx-auto font-medium"
                >
                  আমরা একটি এমন সমাজ গড়ার স্বপ্ন দেখি যেখানে কোনো শিশু শিক্ষার আলো থেকে বঞ্চিত হবে না এবং প্রতিটি মানুষ আত্মনির্ভরশীল হয়ে উঠবে।
                </motion.p>
                
                <div className="grid md:grid-cols-3 gap-10">
                  {missions.map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
                      whileHover={{ 
                        y: -20,
                        scale: 1.02,
                        transition: { duration: 0.3 }
                      }}
                      className="group relative bg-white/5 backdrop-blur-xl p-12 rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden"
                    >
                      {/* Hover Glow Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                      
                      <motion.div 
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        className="bg-white text-slate-950 w-24 h-24 rounded-[2rem] flex items-center justify-center mb-10 mx-auto shadow-[0_20px_40px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform"
                      >
                        {item.icon}
                      </motion.div>
                      
                      <h4 className="text-3xl font-black mb-6 group-hover:text-orange-400 transition-colors">{item.title}</h4>
                      <p className="text-lg text-slate-400 leading-relaxed font-medium group-hover:text-slate-200 transition-colors">{item.desc}</p>
                      
                      {/* Decorative corner element */}
                      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <Projects />
          <Contact />
        </main>
        <Footer />
        <MadeWithDyad />
      </div>
    </>
  );
};

export default Index;