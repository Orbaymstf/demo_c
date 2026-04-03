"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center pt-20">
      {/* Background Image with Parallax Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/hero-bg.png"
          alt="Luxury Aesthetic Clinic"
          fill
          priority
          className="object-cover brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
      </motion.div>

      {/* Content Area */}
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="inline-block text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 bg-primary/10 px-4 py-2 rounded-full backdrop-blur-sm">
              Artistic Science • Timeless Beauty
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-5xl md:text-8xl lg:text-9xl mb-8 leading-[1.1] md:leading-[1.05]"
          >
            Aesthetic <br />
            <span className="italic font-light text-primary">Mastery.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-12 font-sans font-light leading-relaxed"
          >
            Discover the future of skin rejuvenation and facial sculpting. 
            Our medical experts combine advanced technology with an artistic eye 
            to enhance your natural radiance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button className="group relative overflow-hidden bg-secondary text-secondary-foreground px-10 py-5 text-sm uppercase tracking-[0.2em] font-bold rounded-sm w-full sm:w-auto">
              <span className="relative z-10 flex items-center gap-2">
                Book Consultation
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <motion.div
                className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
              />
            </button>

            <button className="group flex items-center gap-4 text-sm uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors duration-300">
              <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all duration-500">
                <Play className="w-4 h-4 fill-foreground group-hover:fill-primary ml-1" />
              </div>
              Watch Film
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.5 }}
        className="absolute bottom-12 right-12 hidden lg:flex flex-col items-end gap-2 text-foreground/40"
      >
        <div className="h-24 w-px bg-border/50 mb-4" />
        <span className="text-[10px] uppercase tracking-[0.5em] origin-right rotate-90 translate-y-12 mb-12">
          Scroll Discover
        </span>
      </motion.div>
    </section>
  );
}
