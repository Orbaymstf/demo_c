"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import BeforeAfter from "@/components/BeforeAfter";
import { motion } from "framer-motion";

const galleryItems = [
  {
    id: 1,
    title: "Lip Sculpting",
    subtitle: "0.5ml Premium HA Filler",
    before: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
    description: "Achieved natural-looking volume and enhanced Cupid's bow definition."
  },
  {
    id: 2,
    title: "Skin Resurfacing",
    subtitle: "Botanical Chemical Peel",
    before: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=600",
    description: "Reduced texture and uneven pigmentation for a radiant glowing complexion."
  },
  {
    id: 3,
    title: "Expression Softening",
    subtitle: "Anti-Wrinkle Injections",
    before: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    description: "Targeted glabellar and forehead lines while maintaining expressive brow movement."
  }
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen pt-32 bg-background pb-32">
      <Navbar />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 block"
          >
            The Perspective of Results
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-9xl leading-tight"
          >
            Art of <br />
            <span className="italic">Subtlety.</span>
          </motion.h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-20 gap-y-32">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col"
            >
              <div className="mb-10">
                <BeforeAfter beforeImage={item.before} afterImage={item.after} />
              </div>
              
              <div className="max-w-md">
                <span className="text-[10px] uppercase tracking-widest font-black text-primary mb-2 block">
                  {item.subtitle}
                </span>
                <h3 className="text-3xl mb-6 font-serif">
                  {item.title}
                </h3>
                <p className="text-foreground/50 font-light leading-relaxed mb-10">
                  {item.description}
                </p>
                <div className="h-px w-full bg-border" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-40 bg-secondary text-secondary-foreground p-10 md:p-20 text-center rounded-sm"
        >
          <h2 className="text-3xl md:text-6xl mb-12 italic font-serif">A Natural Evolution.</h2>
          <p className="max-w-2xl mx-auto text-foreground/60 mb-16 font-light">
            Each procedure is meticulously planned by Mustafa Orbay according to your individual anatomy 
            and desired outcome. The results shown above are indicative of 
            the transformation our medical artists can achieve.
          </p>
          <a
            href="/booking"
            className="inline-block bg-primary text-primary-foreground px-12 py-6 text-[10px] uppercase tracking-[0.3em] font-black hover:bg-white hover:text-secondary transition-all duration-500 rounded-sm"
          >
            Start Your Journey
          </a>
        </motion.div>
      </div>

      <footer className="py-12 border-t border-border mt-32 text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa Orbay Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
