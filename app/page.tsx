import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TestimonialSlider from "@/components/TestimonialSlider";
import Pricing from "@/components/Pricing";
import { ChevronRight } from "lucide-react";

const services = [
  {
    title: "Skin Rejuvenation",
    description: "Advanced laser treatments and chemical peels tailored to your unique skin profile.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Facial Sculpting",
    description: "Masterfully applied injectables and fillers to enhance your natural bone structure.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Body Contouring",
    description: "Non-invasive solutions to sculpt and define your silhouette with precision.",
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Services Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.4em] font-bold text-primary mb-6 block">
                Our Specialties
              </span>
              <h2 className="text-4xl md:text-7xl leading-tight">
                Curated Treatments for <br />
                <span className="italic">Exceptional</span> Results.
              </h2>
            </div>
            <button className="group flex items-center gap-2 text-sm uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors duration-300 pb-2 border-b border-border hover:border-primary">
              View All Services
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {services.map((service, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-8">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                </div>
                <h3 className="text-2xl mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-foreground/60 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="w-0 group-hover:w-full h-px bg-primary transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />
      
      <Pricing />

      {/* Footer / CTA Section */}
      <section className="py-24 md:py-40 px-6 md:px-12 text-center bg-background border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-8xl mb-12 leading-tight">
            Ready to Start Your <br />
            <span className="italic text-primary font-light">Transformation?</span>
          </h2>
          <button className="bg-secondary text-secondary-foreground px-12 py-6 text-sm uppercase tracking-[0.3em] font-bold hover:bg-primary transition-all duration-500 rounded-sm">
            Book Your Consultation
          </button>
        </div>
      </section>

      <footer className="py-12 border-t border-border text-center text-foreground/40 text-[10px] uppercase tracking-[0.2em]">
        © 2026 Mustafa ORBAY Aesthetic Clinic. All Rights Reserved.
      </footer>
    </main>
  );
}
