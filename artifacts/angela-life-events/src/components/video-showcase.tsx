import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Film } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

interface Video {
  id: string;
  title: string;
  category: string;
  embedUrl: string;
  thumbnail?: string;
  date: string;
}

const videos: Video[] = [
  {
    id: '1',
    title: 'Wanda & Siphokazi — uMembeso Ceremony',
    category: 'Traditional Ceremonies',
    embedUrl: 'https://www.youtube.com/embed/placeholder1',
    date: 'May 2026',
  },
  {
    id: '2',
    title: 'Majama\'s Sweet 16 Birthday Celebration',
    category: 'Life Celebrations',
    embedUrl: 'https://www.youtube.com/embed/placeholder2',
    date: 'April 2026',
  },
  {
    id: '3',
    title: 'Legacy Unveiling — Dignified Send-Off',
    category: 'Memorial Events',
    embedUrl: 'https://www.youtube.com/embed/placeholder3',
    date: 'March 2026',
  },
];

const categoryColors: Record<string, string> = {
  'Traditional Ceremonies': 'bg-amber-900/60 text-amber-200',
  'Life Celebrations': 'bg-pink-900/60 text-pink-200',
  'Memorial Events': 'bg-slate-700/60 text-slate-200',
  'Corporate Events': 'bg-emerald-900/60 text-emerald-200',
  'Weddings': 'bg-rose-900/60 text-rose-200',
};

function PlaceholderCard({ video, onOpen }: { video: Video; onOpen: (v: Video) => void }) {
  return (
    <button
      onClick={() => onOpen(video)}
      data-testid={`video-card-${video.id}`}
      className="group w-full text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
    >
      <div className="relative overflow-hidden bg-card border border-border/40 aspect-video flex items-center justify-center transition-all duration-500 group-hover:border-primary/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="relative z-10 flex flex-col items-center gap-4 p-6 text-center">
          <div className="w-16 h-16 rounded-full border border-primary/40 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
            <Play size={22} className="translate-x-0.5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Coming Soon</p>
            <p className="text-foreground/60 text-xs">Video will appear here once uploaded</p>
          </div>
        </div>
        <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 transition-all duration-500" />
      </div>
      <div className="pt-4 pb-2">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm font-medium ${categoryColors[video.category] ?? 'bg-primary/20 text-primary'}`}>
            {video.category}
          </span>
          <span className="text-[10px] text-muted-foreground">{video.date}</span>
        </div>
        <h3 className="text-foreground font-serif text-base leading-snug group-hover:text-primary transition-colors">
          {video.title}
        </h3>
      </div>
    </button>
  );
}

function VideoPlayer({ video, onClose }: { video: Video; onClose: () => void }) {
  const isPlaceholder = video.embedUrl.includes('placeholder');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          data-testid="video-modal-close"
          className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
        >
          <X size={28} />
        </button>

        <div className="aspect-video bg-black border border-white/10 overflow-hidden">
          {isPlaceholder ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center p-8">
              <Film size={48} className="text-primary/60" />
              <div>
                <p className="text-white/80 font-serif text-xl mb-2">{video.title}</p>
                <p className="text-white/40 text-sm max-w-md">
                  This video slot is ready — replace the YouTube embed URL in{' '}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded text-xs">video-showcase.tsx</code>{' '}
                  with the real link to publish this clip.
                </p>
              </div>
            </div>
          ) : (
            <iframe
              src={`${video.embedUrl}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-sm font-medium ${categoryColors[video.category] ?? 'bg-primary/20 text-primary'}`}>
            {video.category}
          </span>
          <p className="text-white/70 font-serif">{video.title}</p>
          <span className="text-white/30 text-xs ml-auto">{video.date}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <>
      <section id="videos" className="py-24 md:py-32 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-center mb-16"
          >
            <motion.p custom={0} variants={fadeUp} className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">
              In Motion
            </motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Recent Events
            </motion.h2>
            <motion.p custom={2} variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed mb-6">
              A glimpse into the moments we create — from joyful celebrations to deeply meaningful ceremonies.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="w-16 h-px bg-primary mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {videos.map((video, i) => (
              <motion.div
                key={video.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                custom={i}
                variants={fadeUp}
              >
                <PlaceholderCard video={video} onOpen={setActiveVideo} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground text-xs mb-6 max-w-md mx-auto">
              Follow us on TikTok and Instagram for more behind-the-scenes moments and event highlights.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="https://www.tiktok.com/@angela.life.event"
                target="_blank"
                rel="noreferrer"
                data-testid="videos-tiktok-link"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border/60 text-foreground/70 hover:border-primary hover:text-primary transition-all duration-300 uppercase text-xs tracking-widest"
              >
                TikTok @angela.life.event
              </a>
              <a
                href="https://instagram.com/angelalifeevents"
                target="_blank"
                rel="noreferrer"
                data-testid="videos-instagram-link"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border/60 text-foreground/70 hover:border-primary hover:text-primary transition-all duration-300 uppercase text-xs tracking-widest"
              >
                Instagram @angelalifeevents
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeVideo && (
          <VideoPlayer video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
