import { motion } from 'framer-motion';
import { Calendar, MapPin, Tag, Phone, ExternalLink } from 'lucide-react';
import safariFlyer from '@assets/FB_IMG_1782968745353_1782970321162.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

const events = [
  {
    id: 1,
    badge: 'Save the Date',
    title: 'A Luxury Outdoor Experience',
    subtitle: 'Katleho\'s Kitchen & Angela Life Events Presents',
    description:
      'An unforgettable luxury outdoor dining and culinary experience under the open sky. Join us for an evening of fine food, breathtaking ambiance, and refined company.',
    image: safariFlyer,
    details: [
      { icon: Calendar, label: 'Date', value: '15 August 2026' },
      { icon: Tag, label: 'Theme', value: 'Safari Apparel' },
      { icon: MapPin, label: 'Venue', value: 'TBC' },
    ],
    price: 'R750 per person',
    contacts: [
      { name: 'Katleho', number: '083 684 7541', wa: '27836847541' },
      { name: 'Rea', number: '071 939 3482', wa: '27719393482' },
    ],
    status: 'upcoming',
  },
];

export function UpcomingEvents() {
  return (
    <section id="events" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4"
          >
            What's On
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6"
          >
            Upcoming Events &amp; Notices
          </motion.h2>
          <motion.div
            custom={2}
            variants={fadeUp}
            className="w-16 h-px bg-primary mx-auto"
          />
        </motion.div>

        <div className="space-y-12">
          {events.map((event, i) => (
            <motion.article
              key={event.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={i}
              variants={fadeUp}
              className="group grid md:grid-cols-2 gap-0 overflow-hidden border border-border/40 bg-card"
              data-testid={`event-card-${event.id}`}
            >
              <div className="relative overflow-hidden bg-black flex items-center justify-center min-h-[20rem] md:min-h-full">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full max-h-[36rem] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs uppercase tracking-widest px-3 py-1.5 font-medium">
                  {event.badge}
                </span>
                <p className="absolute bottom-4 left-4 text-white/90 text-xl font-serif">
                  {event.price}
                </p>
              </div>

              <div className="flex flex-col justify-between p-8 md:p-10 lg:p-12">
                <div>
                  <p className="text-primary/80 text-xs uppercase tracking-widest mb-3">
                    {event.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-4 leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-8 text-sm md:text-base">
                    {event.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {event.details.map(({ icon: Icon, label, value }) => (
                      <li key={label} className="flex items-center gap-3 text-sm">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-primary/30 text-primary shrink-0">
                          <Icon size={14} />
                        </span>
                        <span className="text-muted-foreground uppercase tracking-wider text-xs w-14">{label}:</span>
                        <span className="text-foreground font-medium">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border/40 pt-6">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Book Your Spot</p>
                  <div className="flex flex-wrap gap-3">
                    {event.contacts.map((c) => (
                      <a
                        key={c.name}
                        href={`https://wa.me/${c.wa}`}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`event-contact-${c.name.toLowerCase()}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-xs uppercase tracking-wider"
                      >
                        <Phone size={12} />
                        {c.name}: {c.number}
                      </a>
                    ))}
                    <a
                      href="#contact"
                      data-testid="event-enquire-link"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-xs uppercase tracking-wider"
                    >
                      <ExternalLink size={12} />
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center border border-dashed border-border/40 rounded-sm py-10 px-6"
        >
          <p className="text-muted-foreground text-sm mb-2">Have an event coming up?</p>
          <p className="font-serif text-xl text-foreground mb-6">Let Angela Life Events bring your vision to life.</p>
          <a
            href="#contact"
            data-testid="events-cta-link"
            className="inline-flex items-center justify-center px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 uppercase text-xs tracking-widest"
          >
            Get a Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
