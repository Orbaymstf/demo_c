"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import Image from "next/image";

const stats = [
  { icon: Users, label: "Patients Treated", value: "5,000+" },
  { icon: Award, label: "Years Experience", value: "12+" },
  { icon: Shield, label: "Certifications", value: "15+" },
  { icon: Heart, label: "Patient Satisfaction", value: "99%" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 bg-background pb-32">
      <Navbar />
      
      <div className="container mx-auto px-6 md:px-12">
        {/* Intro Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 block">
              The Artist Behind the Science
            </span>
            <h1 className="text-5xl md:text-8xl leading-tight mb-12">
              Mustafa <br />
              <span className="italic">Orbay.</span>
            </h1>
            <p className="text-xl text-foreground/60 leading-relaxed font-light mb-12">
              With over a decade of dedication to medical aesthetics, Mustafa Orbay has refined 
              the art of subtle transformation. His philosophy combines rigorous clinical 
              expertise with a profound understanding of facial harmony and natural beauty.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className="text-[10px] uppercase tracking-widest font-black opacity-30">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Placeholder for Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] bg-muted rounded-sm overflow-hidden border border-border shadow-2xl"
          >
             <div className="absolute inset-0 flex items-center justify-center text-foreground/10 text-[10px] uppercase tracking-widest font-black">
                [ Dr. Mustafa Orbay Portrait ]
             </div>
             {/* Replace with actual image later */}
             <img 
               src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800" 
               alt="Mustafa Orbay" 
               className="w-full h-full object-cover opacity-80"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </motion.div>
        </div>

        {/* Philosophy Section */}
        <section className="py-32 border-t border-border">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-7xl mb-12 italic font-serif">A Balanced Perspective.</h2>
            <div className="space-y-8 text-lg font-light text-foreground/70 leading-relaxed">
              <p>
                "At my clinic, we don't just perform procedures; we curate experiences. 
                Beauty is found in the smallest details—the way light hits a contour, 
                the subtle curve of a smile, the inherent radiance of healthy skin."
              </p>
              <p>
                Every treatment is a collaboration between medical science and 
                individual identity. We prioritize safety, ethics, and longevity 
                above trends, ensuring that your results are as timeless as they are 
                transformative.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Preview / Atmosphere */}
        <section className="mt-32">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="aspect-square bg-muted overflow-hidden rounded-sm group">
               <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
            </div>
             <div className="aspect-square bg-muted overflow-hidden rounded-sm group">
               <img src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
            </div>
             <div className="aspect-square bg-muted overflow-hidden rounded-sm group">
               <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
            </div>
          </div>
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-bold">
            The Clinic Atmosphere • A Sanctuary for Transformation
          </p>
        </section>
      </div>

      <footer className="py-12 border-t border-border mt-40 text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa Orbay Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
