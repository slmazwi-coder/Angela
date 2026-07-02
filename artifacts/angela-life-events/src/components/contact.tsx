import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission visually
    alert('Thank you for your enquiry. We will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Start Your Journey With Us</h2>
              <p className="text-foreground/70 mb-12 max-w-md text-lg font-light leading-relaxed">
                Whether it's a grand celebration or an intimate gathering, let us craft an experience you'll remember forever.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center shrink-0">
                    <MessageCircle className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-1">WhatsApp</h4>
                    <a href="https://wa.me/27719393482" target="_blank" rel="noreferrer" className="text-xl font-medium text-foreground hover:text-primary transition-colors">
                      071 939 3482
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-1">Location</h4>
                    <p className="text-xl font-medium text-foreground">Matatiele, Eastern Cape<br/>South Africa</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-border/50">
                <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-6">Follow Our Work</h4>
                <div className="flex gap-4">
                  <a href="https://instagram.com/angelalifeevents" target="_blank" rel="noreferrer" className="w-12 h-12 bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                    <Facebook size={20} />
                  </a>
                  <a href="https://tiktok.com/@angela.life.event" target="_blank" rel="noreferrer" className="w-12 h-12 bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                    <SiTiktok size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/2">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-8 md:p-10 border border-border/50"
            >
              <h3 className="font-serif text-3xl text-foreground mb-8">Book a Consultation</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-foreground/70 mb-2">Full Name</label>
                  <input type="text" id="name" required className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary text-foreground transition-colors" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="eventType" className="block text-xs uppercase tracking-widest text-foreground/70 mb-2">Event Type</label>
                    <select id="eventType" required className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary text-foreground transition-colors appearance-none">
                      <option value="">Select event type...</option>
                      <option value="wedding">Wedding / uMembeso</option>
                      <option value="celebration">Birthday / Celebration</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="memorial">Memorial / Send-Off</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-xs uppercase tracking-widest text-foreground/70 mb-2">Estimated Date</label>
                    <input type="date" id="date" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary text-foreground transition-colors" />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-widest text-foreground/70 mb-2">Your Vision</label>
                  <textarea id="message" rows={4} required className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary text-foreground transition-colors resize-none placeholder:text-foreground/30" placeholder="Tell us a bit about your event..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary text-primary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-primary/90 transition-colors">
                  Send Enquiry
                </button>
              </div>
            </motion.form>
          </div>

        </div>
      </div>
    </section>
  );
}
