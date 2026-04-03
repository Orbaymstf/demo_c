"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Syringe, Droplets } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", name: "All Treatments", icon: Sparkles },
  { id: "skincare", name: "Skin Care", icon: Droplets },
  { id: "injectables", name: "Injectables", icon: Syringe },
  { id: "fillers", name: "Dermal Fillers", icon: Sparkles },
];

const treatments = [
  {
    slug: "hydrafacial-luxe",
    title: "HydraFacial Luxe",
    category: "skincare",
    description: "Our signature 6-step deep cleansing and hydration protocol for red-carpet radiance.",
    price: "From $250",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "anti-wrinkle-injections",
    title: "Precision Anti-Wrinkle",
    category: "injectables",
    description: "Subtle, expert muscle-relaxing injections to soften lines while preserving expression.",
    price: "From $350",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "lip-sculpting",
    title: "Bespoke Lip Sculpting",
    category: "fillers",
    description: "Hyaluronic acid fillers to restore volume and define contours with artistic precision.",
    price: "From $500",
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "chemical-peel",
    title: "Botanical Chemical Peel",
    category: "skincare",
    description: "A tailored blend of acids to resurface and brighten your complexion.",
    price: "From $180",
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=600",
  },
];

export default function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTreatments = activeCategory === "all" 
    ? treatments 
    : treatments.filter(t => t.category === activeCategory);

  return (
    <main className="min-h-screen pt-32 bg-background">
      <Navbar />
      
      <section className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 block"
          >
            Refined Solutions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl leading-tight"
          >
            Bespoke <br />
            <span className="italic">Treatments.</span>
          </motion.h1>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-border pb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "group flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-500",
                activeCategory === cat.id 
                  ? "bg-secondary text-secondary-foreground" 
                  : "bg-muted text-foreground/60 hover:bg-muted/80"
              )}
            >
              <cat.icon className={cn("w-4 h-4", activeCategory === cat.id ? "text-primary" : "text-foreground/40")} />
              <span className="text-xs uppercase tracking-widest font-bold">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
          {filteredTreatments.map((treatment, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={treatment.slug}
              className="group"
            >
              <Link href={`/treatments/${treatment.slug}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-8 border border-border">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest font-bold">
                      {treatment.price}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl mb-4 group-hover:text-primary transition-colors duration-300">
                  {treatment.title}
                </h3>
                <p className="text-foreground/50 font-light leading-relaxed mb-6 line-clamp-2">
                  {treatment.description}
                </p>
                <div className="h-px bg-border group-hover:bg-primary transition-colors duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-12 border-t border-border text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa Orbay Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
