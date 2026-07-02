import logoImg from "@assets/FB_IMG_1782968633309_1782969818586.jpg";

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16">
          <div className="text-center md:text-left">
            <img src={logoImg} alt="Angela Life Events" className="h-16 w-auto object-contain mx-auto md:mx-0 mb-6 rounded-sm opacity-80" />
            <p className="text-foreground/60 max-w-xs font-light text-sm">
              Bringing every celebration to life with luxury event planning and decor in the Eastern Cape.
            </p>
          </div>

          <div className="flex gap-12 text-center md:text-left">
            <div>
              <h4 className="text-primary uppercase tracking-widest text-xs font-semibold mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm text-foreground/70">
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Portfolio</a></li>
                <li><a href="#why-us" className="hover:text-primary transition-colors">Why Choose Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary uppercase tracking-widest text-xs font-semibold mb-6">Connect</h4>
              <ul className="space-y-4 text-sm text-foreground/70">
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="https://wa.me/27719393482" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">WhatsApp</a></li>
                <li><a href="https://instagram.com/angelalifeevents" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-white/5">
          <p className="text-foreground/40 text-xs tracking-wider">
            © {new Date().getFullYear()} Angela Life Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
