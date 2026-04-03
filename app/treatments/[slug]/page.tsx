"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ChevronRight, Calendar, Clock, Sparkles, ShieldCheck } from "lucide-react";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";

export default function TreatmentDetail({ params }: { params: { slug: string } }) {
  // Mock data for the demonstration - in a real app, this would be fetched from Sanity
  const treatment = {
    title: params.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
    category: "Specialized Aesthetic Care",
    duration: "45-60 Minutes",
    recovery: "Minimal Downtime",
    results: "Immediate & Progressive",
    description: "A meticulously crafted treatment designed to restore your natural radiance. Using the latest medical-grade technology and premium formulations, we target the foundational layers of your skin to achieve results that are both transformative and natural-looking.",
    benefits: [
      "Deep hydration and cellular rejuvenation",
      "Noticeable reduction in fine lines and texture",
      "Customized blend of active medical ingredients",
      "Sourced from the world's leading aesthetic laboratories"
    ],
    price: "From $350",
    beforeImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  };

  return (
    <main className="min-h-screen pt-32 bg-background pb-32">
      <Navbar />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24">
          
          {/* Header & Main Info */}
          <div className="lg:col-span-12">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-8"
            >
              <Link href="/treatments" className="hover:text-foreground transition-colors transition-colors">Treatments</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground/40">{treatment.category}</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-9xl leading-[1.1] mb-12"
            >
              {treatment.title}<br />
              <span className="italic font-light">Experience.</span>
            </motion.h1>
          </div>

          {/* Left Column: Visuals */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-16"
            >
              <BeforeAfter 
                beforeImage={treatment.beforeImage} 
                afterImage={treatment.afterImage} 
              />
              <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-foreground/40 text-center font-bold">
                Actual patient result • Swipe to compare
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-stone max-w-none mb-16"
            >
              <h2 className="text-3xl mb-8 font-serif">A Scientific <span className="italic font-light">Elegance</span></h2>
              <p className="text-xl text-foreground/60 leading-relaxed font-light mb-8">
                {treatment.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mt-12 bg-muted p-10 rounded-sm">
                {treatment.benefits.map((benefit, i) => (
                  <div key={i} className="flex gap-4">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium tracking-wide">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Booking & Details */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-40 bg-secondary text-secondary-foreground p-10 md:p-12 rounded-sm border border-border/10 shadow-2xl"
            >
              <h3 className="text-3xl mb-12 text-primary font-serif italic text-primary">Mastering Time.</h3>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-center justify-between border-b border-border/10 pb-6">
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-xs uppercase tracking-widest font-bold opacity-60">Duration</span>
                  </div>
                  <span className="text-sm font-medium">{treatment.duration}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border/10 pb-6">
                  <div className="flex items-center gap-4">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <span className="text-xs uppercase tracking-widest font-bold opacity-60">Recovery</span>
                  </div>
                  <span className="text-sm font-medium">{treatment.recovery}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border/10 pb-6">
                  <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-xs uppercase tracking-widest font-bold opacity-60">Investment</span>
                  </div>
                  <span className="text-sm font-bold text-primary">{treatment.price}</span>
                </div>
              </div>

              <Link 
                href="/booking"
                className="block w-full bg-primary text-primary-foreground py-6 text-center text-xs uppercase tracking-[0.3em] font-black hover:bg-white hover:text-secondary transition-all duration-500 rounded-sm"
              >
                Secure New Appointment
              </Link>
              
              <p className="mt-6 text-center text-[10px] uppercase tracking-widest text-foreground/40 font-bold opacity-50">
                A non-refundable deposit of $100 is required
              </p>
            </motion.div>
          </div>

        </div>
      </div>
      
      <footer className="py-12 border-t border-border mt-32 text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa Orbay Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
