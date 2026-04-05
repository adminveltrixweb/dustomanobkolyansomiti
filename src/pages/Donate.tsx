"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HandHelping, ArrowLeft, CheckCircle2, Copy, QrCode, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { showSuccess } from "@/utils/toast";
import { Link } from 'react-router-dom';

const Donate = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const upiId = "9831842462@upi"; // Example UPI ID

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    showSuccess("আপনার তথ্য সফলভাবে জমা হয়েছে। অনুগ্রহ করে পেমেন্ট সম্পন্ন করুন।");
  };

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    showSuccess("UPI ID কপি করা হয়েছে!");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-orange-600 transition-colors font-bold">
            <ArrowLeft size={20} />
            ফিরে যান
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-orange-600 p-2 rounded-lg">
              <HandHelping className="text-white w-5 h-5" />
            </div>
            <span className="font-black text-xl text-slate-900">DMKS</span>
          </div>
          <div className="w-20" /> {/* Spacer */}
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
            >
              মানবতার সেবায় <span className="text-orange-600">দান করুন</span>
            </motion.h1>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              আপনার সামান্য দান একটি শিশুর শিক্ষা বা একজন অসুস্থ মানুষের চিকিৎসার খরচ যোগাতে পারে।
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Form */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-orange-500 rounded-full" />
                আপনার তথ্য দিন
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-bold text-slate-700">পূর্ণ নাম</Label>
                  <Input id="name" required placeholder="আপনার নাম লিখুন" className="h-12 rounded-xl border-slate-200 focus:ring-orange-500" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-bold text-slate-700">ফোন নম্বর</Label>
                    <Input id="phone" required type="tel" placeholder="ফোন নম্বর" className="h-12 rounded-xl border-slate-200 focus:ring-orange-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="font-bold text-slate-700">দানের পরিমাণ (₹)</Label>
                    <Input id="amount" required type="number" placeholder="টাকার পরিমাণ" className="h-12 rounded-xl border-slate-200 focus:ring-orange-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-bold text-slate-700">ইমেইল (ঐচ্ছিক)</Label>
                  <Input id="email" type="email" placeholder="আপনার ইমেইল" className="h-12 rounded-xl border-slate-200 focus:ring-orange-500" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-bold text-slate-700">বার্তা (ঐচ্ছিক)</Label>
                  <Textarea id="message" placeholder="আমাদের জন্য কোনো বার্তা থাকলে লিখুন..." className="min-h-[100px] rounded-xl border-slate-200 focus:ring-orange-500" />
                </div>

                <Button type="submit" className="w-full h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-orange-200 transition-all active:scale-95">
                  তথ্য জমা দিন
                </Button>
              </form>
            </motion.div>

            {/* Right: Payment QR */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="bg-slate-900 text-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                {/* Decorative background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
                
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <QrCode className="text-orange-500" />
                  পেমেন্ট করুন
                </h2>

                <div className="bg-white p-6 rounded-3xl mb-8 flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[240px] bg-slate-100 rounded-2xl flex items-center justify-center mb-4 overflow-hidden border-4 border-slate-50">
                    {/* Placeholder for QR Code - In real app, generate using UPI ID */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=${upiId}&pn=DMKS&cu=INR`} 
                      alt="UPI QR Code" 
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-slate-400 text-sm font-medium mb-2">স্ক্যান করে পেমেন্ট করুন</p>
                  <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
                    <span className="text-slate-900 font-bold">{upiId}</span>
                    <button onClick={copyUpi} className="text-orange-600 hover:text-orange-700">
                      <Copy size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-500/20 p-1.5 rounded-full mt-1">
                      <CheckCircle2 className="text-orange-500 w-4 h-4" />
                    </div>
                    <p className="text-slate-300 text-sm">পেমেন্ট করার পর স্ক্রিনশটটি আমাদের হোয়াটসঅ্যাপ নম্বরে পাঠিয়ে দিন।</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-500/20 p-1.5 rounded-full mt-1">
                      <ShieldCheck className="text-orange-500 w-4 h-4" />
                    </div>
                    <p className="text-slate-300 text-sm">আপনার প্রতিটি টাকা সরাসরি দুস্থ মানুষের কল্যাণে ব্যয় করা হবে।</p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-3">
                    <ShieldCheck className="text-blue-600" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">১০০% নিরাপদ</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-3">
                    <CheckCircle2 className="text-green-600" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">স্বচ্ছ হিসাব</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Donate;