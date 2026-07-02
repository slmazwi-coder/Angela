import { motion } from 'framer-motion';
import { MapPin, Globe, Sparkles, Eye } from 'lucide-react';

const points = [
  {
    title: "Locally Rooted in Matatiele",
    description: "Deeply connected to our community, we understand local traditions while offering world-class execution.",
    icon: MapPin,
  },
  {
    title: "Cultural & Modern Expertise",
    description: "We masterfully blend cultural reverence with contemporary luxury for a timeless aesthetic.",
    icon: Globe,
  },
  {
    title: "Full-Service Styling",
    description: "From concept to teardown, we manage the visual narrative so you can simply enjoy the moment.",
    icon: Sparkles,
  },
  {
    title: "Every Detail Considered",
    description: "Napkin rings, ambient lighting, floral symmetry — true elegance lives in our obsession with details.",
    icon: Eye,
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">The Angela Difference</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, i) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card p-8 border border-border/50 hover:border-primary transition-colors text-center group"
              >
                <div className="mx-auto w-16 h-16 bg-background rounded-full flex items-center justify-center border border-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-4">{point.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
