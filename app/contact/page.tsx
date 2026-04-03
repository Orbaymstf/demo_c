"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Send, Phone, Mail, MapPin, Share2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Do you offer initial consultations?",
    answer: "Yes, every treatment starts with a comprehensive medical consultation. Our experts will assess your anatomy, discuss your goals, and create a bespoke treatment plan."
  },
  {
    question: "Is there downtime after injectables?",
    answer: "Most injectable treatments have minimal downtime. Some localized swelling or minor bruising may occur, but these typically resolve within 24–48 hours."
  },
  {
    question: "How long do dermal fillers last?",
    answer: "Results vary based on the product used and the area treated, but most premium hyaluronic acid fillers last between 6 to 18 months."
  },
  {
    question: "Can I book a treatment on the same day as my consultation?",
    answer: "In many cases, yes. However, for certain specialized procedures, we may recommend a 'cooling-off' period between consultation and treatment."
  }
];

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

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
            Connect with Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-9xl leading-tight"
          >
            Reach <br />
            <span className="italic">Mustafa Orbay.</span>
          </motion.h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 md:gap-32">
          
          {/* Contact Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-sm bg-muted flex items-center justify-center shrink-0 border border-border group-hover:border-primary transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-widest font-black text-foreground/40 mb-2">Call the Clinic</h3>
                  <p className="text-2xl font-serif">+1 (555) 888 22 22</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-sm bg-muted flex items-center justify-center shrink-0 border border-border group-hover:border-primary transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-widest font-black text-foreground/40 mb-2">Write to Our Team</h3>
                  <p className="text-2xl font-serif">concierge@antigravityclinic.com</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-sm bg-muted flex items-center justify-center shrink-0 border border-border group-hover:border-primary transition-colors">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-widest font-black text-foreground/40 mb-2">Visit the Atelier</h3>
                  <p className="text-2xl font-serif">728 Mayfair Crescent, <br />London W1K 3QA</p>
                </div>
              </div>

              <div className="pt-16 border-t border-border flex gap-8 h-20 items-center">
                 <a href="#" className="text-foreground/40 hover:text-primary transition-colors"><Share2 className="w-5 h-5" /></a>
                 <a href="#" className="text-foreground/40 hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
                 <span className="text-[10px] uppercase tracking-widest font-black text-foreground/20">Follow the Transformation</span>
              </div>
            </motion.div>
          </div>

          {/* FAQ Accordion */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl mb-16 font-serif italic">Common <span className="text-primary">Curiosities.</span></h2>
              <div className="space-y-6">
                 {faqs.map((faq, idx) => (
                   <div key={idx} className="border-b border-border pb-8 last:border-0">
                      <button 
                        onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                        className="w-full flex justify-between items-center text-left"
                      >
                         <span className="text-lg font-medium pr-10">{faq.question}</span>
                         <div className={cn(
                           "shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all",
                           activeFaq === idx ? "bg-primary border-primary text-white" : "text-foreground/40"
                         )}>
                            {activeFaq === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                         </div>
                      </button>
                      <AnimatePresence>
                         {activeFaq === idx && (
                           <motion.div
                             initial={{ opacity: 0, height: 0 }}
                             animate={{ opacity: 1, height: "auto" }}
                             exit={{ opacity: 0, height: 0 }}
                             transition={{ duration: 0.3 }}
                             className="overflow-hidden"
                           >
                             <p className="pt-6 text-foreground/50 font-light leading-relaxed">
                               {faq.answer}
                             </p>
                           </motion.div>
                         )}
                      </AnimatePresence>
                   </div>
                 ))}
              </div>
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
