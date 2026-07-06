import React from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Gallery } from '@/components/gallery';
import { WhyChooseUs } from '@/components/why-choose-us';
import { Testimonials } from '@/components/testimonials';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { UpcomingEvents } from '@/components/upcoming-events';
import { VideoShowcase } from '@/components/video-showcase';
import { Chatbot } from '@/components/chatbot';

export function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <VideoShowcase />
      <UpcomingEvents />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
