"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    content: "The attention to detail and artistic approach at Antigravity is unmatched. My skin has never looked more radiant and natural.",
    author: "Elena Rossi",
    role: "Fashion Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    content: "I was hesitant about fillers, but the medical team made me feel so at ease. The results are subtle, elegant, and exactly what I wanted.",
    author: "Sophia Chen",
    role: "Architect",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    content: "A truly bespoke experience. From the first consultation to the final result, the professionalism and care were exceptional.",
    author: "Isabella Martinez",
    role: "Art Curator",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <Quote className="absolute -top-12 -left-12 w-64 h-64 text-primary/5 rotate-12" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6"
          >
            Guest Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl max-w-3xl"
          >
            Refining the <span className="italic">Perspective</span> of Beauty.
          </motion.h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center"
            >
              {/* Image / Video Container */}
              <div className="relative group aspect-[4/5] md:aspect-square overflow-hidden rounded-sm">
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].author}
                  className="w-full h-full object-cover transition-transform duration-2000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Play Button Overlay (Simulated Video) */}
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-20 h-20 rounded-full bg-primary/90 backdrop-blur-md flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Play className="w-6 h-6 fill-white text-white ml-1" />
                  </div>
                </button>
              </div>

              {/* Text Content */}
              <div className="flex flex-col justify-center text-left">
                <div className="mb-8">
                  <Quote className="w-12 h-12 text-primary/40 mb-6" />
                  <p className="text-2xl md:text-3xl lg:text-4xl leading-snug lg:leading-tight italic font-serif">
                    &ldquo;{testimonials[index].content}&rdquo;
                  </p>
                </div>
                
                <div className="flex flex-col gap-1">
                  <span className="text-lg font-bold uppercase tracking-widest text-primary">
                    {testimonials[index].author}
                  </span>
                  <span className="text-sm font-sans uppercase tracking-[0.2em] text-foreground/50">
                    {testimonials[index].role}
                  </span>
                </div>

                {/* Progress Indicators */}
                <div className="mt-12 flex items-center gap-4">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={cn(
                        "h-1.5 transition-all duration-500 ease-out rounded-full",
                        i === index ? "w-12 bg-primary" : "w-6 bg-border/30 hover:bg-border/60"
                      )}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-20 right-0 flex gap-4">
            <button
              onClick={prev}
              className="w-14 h-14 border border-border/30 flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all duration-300 rounded-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 border border-border/30 flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all duration-300 rounded-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
