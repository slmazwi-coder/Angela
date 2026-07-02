import { motion } from 'framer-motion';
import imgTrad from "@assets/FB_IMG_1782968756442_1782969839743.jpg";
import imgLife from "@assets/FB_IMG_1782968817930_1782969839689.jpg";
import imgCorp from "@assets/FB_IMG_1782968718791_1782969839875.jpg";
import imgMem from "@assets/FB_IMG_1782968676243_1782969840037.jpg";

const services = [
  {
    title: "Weddings & Traditional Ceremonies",
    description: "Impeccable styling for Weddings, uMembeso, and Lobola Luncheons. We weave cultural depth with modern luxury.",
    image: imgTrad,
  },
  {
    title: "Life Celebrations",
    description: "From Sweet 16s and kiddies parties to milestone adult birthdays, anniversaries, and breathtaking baby showers.",
    image: imgLife,
  },
  {
    title: "Corporate Events",
    description: "Elevate your brand with sophisticated functions, product launches, and memorable end-of-year staff celebrations.",
    image: imgCorp,
  },
  {
    title: "Memorial & Legacy Events",
    description: "Dignified send-offs and tombstone unveilings arranged with the utmost respect, grace, and exquisite attention to detail.",
    image: imgMem,
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Our Services</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto"></div>
        </div>

        <div className="space-y-20 md:space-y-32">
          {services.map((service, index) => (
            <div 
              key={service.title} 
              className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <motion.div 
                initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 aspect-[4/5] overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale-[20%]"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-1/2 p-6 md:p-0"
              >
                <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
                  0{index + 1}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                  {service.title}
                </h3>
                <p className="text-foreground/70 text-lg leading-relaxed mb-8 max-w-md">
                  {service.description}
                </p>
                <a 
                  href="#contact" 
                  className="text-primary uppercase tracking-widest text-sm font-medium border-b border-primary pb-1 hover:text-primary-foreground hover:bg-primary transition-all p-2"
                >
                  Enquire Now
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
