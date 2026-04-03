"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const pricingTiers = [
  {
    title: "Skin Essentials",
    subtitle: "Foundational Care",
    price: "$180",
    features: [
      "Custom Skin Analysis",
      "Signature Botanical Peel",
      "Deep Hydration Therapy",
      "Post-Treatment Care Kit"
    ],
    cta: "Book Skin Care",
    href: "/booking?category=skincare"
  },
  {
    title: "Injectable Artistry",
    subtitle: "Precision Refinement",
    price: "$350",
    featured: true,
    features: [
      "Expert Medical Consultation",
      "Botulinum Toxin Type A",
      "Precision Mapping",
      "Complimentary 2-Week Review"
    ],
    cta: "Book Injectable",
    href: "/booking?category=injectables"
  },
  {
    title: "Volume & Contour",
    subtitle: "Dermal Mastery",
    price: "$500",
    features: [
      "Bespoke Facial Mapping",
      "Premium HA Fillers",
      "Cannula or Needle Technique",
      "Immediate Results"
    ],
    cta: "Book Filler",
    href: "/booking?category=fillers"
  }
];

export default function Pricing() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 block"
          >
            Investment in Self
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl mb-8 leading-tight"
          >
            Transparent <span className="italic">Luxury.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/50 max-w-xl mx-auto font-light"
          >
            Individual treatment prices may vary based on personal requirements 
            and targeted goals determined during consultation.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, idx) => (
            <motion.div
              key={tier.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "relative p-10 md:p-12 rounded-sm border transition-all duration-500",
                tier.featured 
                  ? "bg-secondary text-secondary-foreground border-primary/20 shadow-2xl scale-105 z-10" 
                  : "bg-background border-border hover:border-primary/30"
              )}
            >
              {tier.featured && (
                <div className="absolute top-0 right-0 left-0 -translate-y-1/2 flex justify-center">
                  <span className="bg-primary text-primary-foreground px-4 py-1 text-[10px] uppercase tracking-widest font-black rounded-full">
                    Most Requested
                  </span>
                </div>
              )}
              
              <div className="mb-10">
                <h3 className="text-xl font-bold uppercase tracking-widest mb-2">{tier.title}</h3>
                <p className="text-sm italic opacity-60 font-serif">{tier.subtitle}</p>
              </div>

              <div className="mb-10 border-b border-border/10 pb-10 flex items-baseline gap-2">
                <span className="text-5xl font-light">{tier.price}</span>
                <span className="text-xs uppercase tracking-widest opacity-40 font-bold">Base</span>
              </div>

              <ul className="space-y-6 mb-12">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-4 items-start">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm font-light opacity-80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.href}
                className={cn(
                  "group flex items-center justify-center gap-2 w-full py-5 text-center text-xs uppercase tracking-[0.3em] font-black transition-all duration-500 rounded-sm outline-none",
                  tier.featured
                    ? "bg-primary text-primary-foreground hover:bg-white hover:text-secondary"
                    : "bg-secondary text-secondary-foreground hover:bg-primary"
                )}
              >
                {tier.cta}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
