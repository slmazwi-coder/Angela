import { motion } from 'framer-motion';
import heroBg from "@assets/FB_IMG_1782968662354_1782969840102.jpg";
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <img 
          src={heroBg} 
          alt="Luxury table setting" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-primary tracking-[0.2em] uppercase text-sm md:text-base font-medium mb-6"
        >
          Matatiele, Eastern Cape
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl text-foreground font-serif leading-[1.1] mb-6 max-w-5xl mx-auto"
        >
          Bringing Every Celebration to Life
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 font-light"
        >
          The premier full-service event planning and decor house for unforgettable milestones and deeply dignified send-offs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-medium uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors gap-2"
          >
            Book a Consultation
            <ArrowRight size={16} />
          </a>
          <a
            href="https://wa.me/27719393482"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-border text-foreground hover:border-primary hover:text-primary transition-colors font-medium uppercase tracking-widest text-sm"
          >
            WhatsApp Us
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
