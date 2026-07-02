import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Siphokazi M.",
    event: "uMembeso Ceremony",
    quote: "Angela Life Events completely transformed our uMembeso. The blend of our culture with such modern elegance was beyond anything we imagined. Truly a five-star experience right here at home."
  },
  {
    name: "Lindiwe & Thabo",
    event: "Wedding Celebration",
    quote: "We didn't have to worry about a single detail. The table settings, the lighting, the florals — absolute perfection. They brought our dream celebration to life."
  },
  {
    name: "Nomsa D.",
    event: "Memorial Send-Off",
    quote: "The dignity and grace they brought to my mother's send-off brought peace to our family. The setup was breathtakingly beautiful and respectful."
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Words of Love</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-8 border border-primary/20 bg-background relative"
            >
              <div className="text-primary text-6xl font-serif absolute top-4 left-4 opacity-20">"</div>
              <p className="text-foreground/80 leading-relaxed mb-8 relative z-10 font-light italic">
                {test.quote}
              </p>
              <div className="mt-auto">
                <h4 className="text-foreground font-medium uppercase tracking-widest text-sm mb-1">{test.name}</h4>
                <p className="text-primary text-xs tracking-wider uppercase">{test.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
