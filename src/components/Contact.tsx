"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-4">যোগাযোগ করুন</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-4">আমাদের সাথে কথা বলুন</h3>
          <p className="text-slate-600">আপনার যেকোনো প্রশ্ন বা সহযোগিতার জন্য আমাদের সাথে যোগাযোগ করতে পারেন।</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="bg-orange-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="text-orange-600 w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">ঠিকানা</h4>
              <p className="text-slate-600 leading-relaxed">
                নতুনপল্লী (পূর্ব), পোস্ট সোনারপুর,<br />কলকাতা ৭০০১৫০
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="text-blue-600 w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">ফোন নম্বর</h4>
              <p className="text-slate-600">+৯১ ৯৮৩১৮৪২৪৬২</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-green-100 p-8 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Mail className="text-green-600 w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">ইমেইল</h4>
              <p className="text-slate-600">info@dmks.org</p>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">আপনার নাম</label>
                    <Input placeholder="নাম লিখুন" className="rounded-xl h-12 border-slate-200 focus:ring-orange-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">ফোন নম্বর</label>
                    <Input placeholder="ফোন নম্বর লিখুন" className="rounded-xl h-12 border-slate-200 focus:ring-orange-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">বিষয়</label>
                  <Input placeholder="বিষয় লিখুন" className="rounded-xl h-12 border-slate-200 focus:ring-orange-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">বার্তা</label>
                  <Textarea placeholder="আপনার বার্তা এখানে লিখুন..." className="rounded-xl min-h-[150px] border-slate-200 focus:ring-orange-500" />
                </div>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white h-14 rounded-xl text-lg font-bold group">
                  বার্তা পাঠান
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;