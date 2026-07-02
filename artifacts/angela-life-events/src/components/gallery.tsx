import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import imgMemorial1 from "@assets/FB_IMG_1782968873162_1782969839589.jpg";
import imgCake from "@assets/FB_IMG_1782968825414_1782969839633.jpg";
import imgVenue from "@assets/FB_IMG_1782968817930_1782969839689.jpg";
import imgMembeso from "@assets/FB_IMG_1782968756442_1782969839743.jpg";
import imgFlyer from "@assets/FB_IMG_1782968745353_1782969839802.jpg";
import imgLounge from "@assets/FB_IMG_1782968718791_1782969839875.jpg";
import imgBaby from "@assets/FB_IMG_1782968710430_1782969839930.jpg";
import imgOcean from "@assets/FB_IMG_1782968704272_1782969839980.jpg";
import imgMemorial2 from "@assets/FB_IMG_1782968676243_1782969840037.jpg";
import imgTable from "@assets/FB_IMG_1782968662354_1782969840102.jpg";
import imgChairs from "@assets/FB_IMG_1782968658867_1782969840168.jpg";
import imgMembesoLounge from "@assets/FB_IMG_1782968653095_1782969840231.jpg";

type Category = 'All' | 'Weddings' | 'Celebrations' | 'Corporate' | 'Memorials';

const galleryItems = [
  { id: 1, src: imgMembeso, category: 'Weddings', alt: 'uMembeso backdrop' },
  { id: 2, src: imgMembesoLounge, category: 'Weddings', alt: 'uMembeso lounge stage' },
  { id: 3, src: imgTable, category: 'Weddings', alt: 'Table setting detail' },
  { id: 4, src: imgVenue, category: 'Celebrations', alt: 'Sweet 16 venue' },
  { id: 5, src: imgCake, category: 'Celebrations', alt: 'Sweet 16 birthday cake' },
  { id: 6, src: imgBaby, category: 'Celebrations', alt: 'Baby birthday table' },
  { id: 7, src: imgOcean, category: 'Celebrations', alt: 'Ocean theme backdrop' },
  { id: 8, src: imgChairs, category: 'Celebrations', alt: 'Boucle donut chairs' },
  { id: 9, src: imgLounge, category: 'Corporate', alt: 'Outdoor event lounge' },
  { id: 10, src: imgFlyer, category: 'Corporate', alt: 'Katleho\'s Kitchen flyer' },
  { id: 11, src: imgMemorial1, category: 'Memorials', alt: 'Tombstone unveiling' },
  { id: 12, src: imgMemorial2, category: 'Memorials', alt: 'Elegant memorial' },
];

export function Gallery() {
  const [filter, setFilter] = useState<Category>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Our Portfolio</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['All', 'Weddings', 'Celebrations', 'Corporate', 'Memorials'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat as Category)}
                className={`px-4 py-2 uppercase tracking-widest text-xs transition-colors border ${
                  filter === cat 
                    ? 'border-primary bg-primary text-primary-foreground' 
                    : 'border-border text-foreground hover:border-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="aspect-square cursor-pointer overflow-hidden relative group"
                onClick={() => setSelectedImage(item.src)}
              >
                <img 
                  src={item.src} 
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <img 
              src={selectedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-[90dvh] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
