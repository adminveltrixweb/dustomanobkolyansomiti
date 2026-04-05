"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-600">
      <Navbar />
      <main>
        <Hero />
        <About />
        
        {/* Mission Section - Inline for simplicity */}
        <section id="mission" className="py-24 bg-orange-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-12">
                আমরা একটি এমন সমাজ গড়ার স্বপ্ন দেখি যেখানে কোনো শিশু শিক্ষার আলো থেকে বঞ্চিত হবে না, কোনো মানুষ বিনা চিকিৎসায় মারা যাবে না এবং প্রতিটি মানুষ আত্মনির্ভরশীল হয়ে উঠবে।
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: 'শিক্ষা', desc: 'অসহায় শিশুদের জন্য মানসম্মত শিক্ষা নিশ্চিত করা।' },
                  { title: 'স্বাস্থ্য', desc: 'বিনামূল্যে চিকিৎসা সেবা ও ঔষধ সরবরাহ করা।' },
                  { title: 'উন্নয়ন', desc: 'কর্মসংস্থান সৃষ্টির মাধ্যমে স্বাবলম্বী করে তোলা।' }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                    <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                    <p className="opacity-80">{item.desc}</p>
                  </div>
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