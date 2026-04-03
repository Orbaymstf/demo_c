"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Calendar, Clock, CreditCard, CheckCircle2, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, name: "Consultation", icon: Calendar },
  { id: 2, name: "Schedule", icon: Clock },
  { id: 3, name: "Security Deposit", icon: CreditCard },
  { id: 4, name: "Confirmation", icon: CheckCircle2 }
];

const treatments = [
  { id: "skincare", name: "Skin Care Luxe", price: "$250", duration: "60 mins" },
  { id: "injectables", name: "Precision Anti-Wrinkle", price: "$350", duration: "30 mins" },
  { id: "fillers", name: "Bespoke Lip Sculpting", price: "$500", duration: "45 mins" }
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <main className="min-h-screen pt-32 bg-background pb-32">
      <Navbar />
      
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        {/* Progress Bar */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-4">
            {steps.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-4 group">
                <div 
                  className={cn(
                    "w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500",
                    step >= s.id ? "bg-primary border-primary text-white" : "border-border text-foreground/20"
                  )}
                >
                  <s.icon className="w-5 h-5" />
                </div>
                <span className={cn(
                  "text-[10px] uppercase tracking-widest font-black",
                  step >= s.id ? "text-primary" : "text-foreground/20"
                )}>
                  {s.name}
                </span>
              </div>
            ))}
          </div>
          <div className="h-0.5 bg-border rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute inset-0 bg-primary h-full"
              initial={{ width: "0%" }}
              animate={{ width: `${(step - 1) * 33.33}%` }}
              transition={{ duration: 0.8, ease: "circOut" }}
            />
          </div>
        </div>

        <div className="bg-muted p-10 md:p-20 rounded-sm border border-border shadow-xl min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Select Treatment */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col flex-1"
              >
                <div className="mb-12">
                  <h2 className="text-3xl md:text-5xl font-serif mb-4 italic">Bespoke Selection.</h2>
                  <p className="text-foreground/50 font-light italic">Select the procedure you wish to explore with our medical artists.</p>
                </div>
                
                <div className="space-y-6">
                  {treatments.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTreatment(t.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-8 rounded-sm border transition-all duration-500 text-left",
                        selectedTreatment === t.id 
                          ? "bg-secondary text-secondary-foreground border-primary shadow-lg" 
                          : "bg-background border-border hover:border-primary/40"
                      )}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-lg font-bold uppercase tracking-widest">{t.name}</span>
                        <div className="flex gap-4 text-xs font-light opacity-60">
                          <span>{t.duration}</span>
                          <span>Investment: {t.price}</span>
                        </div>
                      </div>
                      <div className={cn(
                        "w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-500",
                        selectedTreatment === t.id ? "bg-primary border-primary text-white" : "border-border"
                      )}>
                        {selectedTreatment === t.id && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>
                
                <div className="mt-12 pt-12 border-t border-border/10 flex justify-end">
                  <button
                    disabled={!selectedTreatment}
                    onClick={nextStep}
                    className="group bg-primary text-primary-foreground px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-black hover:bg-secondary transition-all duration-500 rounded-sm disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Continue Journey
                    <ChevronRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Schedule (Simplified Mock) */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col flex-1"
              >
                <div className="mb-12">
                   <button onClick={prevStep} className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-foreground/40 font-bold mb-8 hover:text-primary transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>
                  <h2 className="text-3xl md:text-5xl font-serif mb-4 italic">Time for Reflection.</h2>
                  <p className="text-foreground/50 font-light italic">Choose a moment that allows for your transformation.</p>
                </div>

                <div className="grid md:grid-cols-7 gap-4 mb-12">
                   {/* This would be a real calendar component */}
                   {Array.from({ length: 7 }).map((_, i) => (
                     <div key={i} className="bg-background border border-border p-6 rounded-sm text-center flex flex-col gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                        <span className="text-[10px] uppercase font-black opacity-40">Mon</span>
                        <span className="text-xl font-bold">{12 + i}</span>
                     </div>
                   ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"].map((time) => (
                     <button key={time} className="bg-background border border-border py-4 text-[10px] uppercase tracking-widest font-black rounded-sm hover:border-primary hover:text-primary transition-all duration-500">
                        {time}
                     </button>
                   ))}
                </div>

                <div className="mt-12 pt-12 border-t border-border/10 flex justify-end gap-6">
                  <button
                    onClick={nextStep}
                    className="group bg-primary text-primary-foreground px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-black hover:bg-secondary transition-all duration-500 rounded-sm"
                  >
                    Confirm Schedule
                    <ChevronRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment (Simplified Mock) */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col flex-1"
              >
                 <div className="mb-12">
                   <button onClick={prevStep} className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-foreground/40 font-bold mb-8 hover:text-primary transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>
                  <h2 className="text-3xl md:text-5xl font-serif mb-4 italic">Security Deposit.</h2>
                  <p className="text-foreground/50 font-light italic">A non-refundable $100 deposit is required to secure your appointment.</p>
                </div>

                <div className="bg-background border border-border p-10 md:p-20 flex flex-col items-center justify-center text-center gap-10">
                   <div className="w-20 h-20 rounded-full border-2 border-dashed border-primary/20 flex items-center justify-center animate-pulse">
                      <CreditCard className="w-10 h-10 text-primary/40" />
                   </div>
                   <div className="max-w-xs flex flex-col gap-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40">Ready for Payment</span>
                      <p className="text-sm font-light italic opacity-60">You will be redirected to our secure Stripe gateway to complete the deposit.</p>
                   </div>
                </div>

                 <div className="mt-12 pt-12 border-t border-border/10 flex justify-end">
                  <button
                    onClick={nextStep}
                    className="group bg-primary text-primary-foreground px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-black hover:bg-secondary transition-all duration-500 rounded-sm"
                  >
                    Complete Secure Deposit
                    <ChevronRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation (Mock) */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 1, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col flex-1 items-center justify-center text-center"
              >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "backOut" }}
                    className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-10 text-white"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>
                  <h2 className="text-4xl md:text-7xl font-serif mb-6 italic">Confirmed.</h2>
                  <p className="text-xl font-light text-foreground/50 max-w-sm mb-16 italic">Your transformation journey has begun. You will receive a bespoke confirmation email shortly.</p>
                  
                  <div className="flex flex-col md:flex-row gap-6">
                    <button className="bg-secondary text-secondary-foreground px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-black hover:bg-primary transition-all duration-500 rounded-sm">
                      Add to Calendar
                    </button>
                    <a href="/" className="text-[10px] uppercase tracking-[0.3em] font-black text-foreground hover:text-primary transition-colors py-5 px-12 block">
                      Return to Gallery
                    </a>
                  </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      <footer className="py-12 border-t border-border mt-32 text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa Orbay Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
