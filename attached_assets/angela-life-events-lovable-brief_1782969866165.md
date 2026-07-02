# Angela Life Events — Lovable Build Brief

## Business Snapshot
- **Name:** Angela Life Events
- **Location:** Matatiele, Eastern Cape, South Africa
- **Industry:** Full-service events planning & decor
- **Social proof:** Active Instagram (@angelalifeevents, 1,500+ followers, ~1,700 posts), active TikTok (@angela.life.event), Facebook page "Angela Life Events | Matatiele"
- **Positioning:** A full-spectrum "life events" house — covers modern celebrations (weddings, birthdays, corporate) AND traditional/cultural ceremonies (uMembeso, lobola) AND solemn memorial events (dignified send-offs, legacy/tombstone unveilings). This range is the core differentiator — most decor competitors in the area only do weddings/parties.

## Service Categories (for site structure)
1. **Weddings & Traditional Ceremonies** — Weddings, uMembeso (lobola/dowry decor), Lobola luncheons
2. **Life Celebrations** — Adult birthdays, Kiddies birthdays, Anniversaries, Bridal showers, Baby showers
3. **Corporate Events** — Functions, launches, staff events
4. **Memorial & Legacy Events** — Dignified send-offs, Legacy/tombstone unveiling celebrations

## Note on source material
Angela Life Events' Facebook page is privacy-restricted to non-followers, so photos/testimonials can't be scraped directly. Recommend Somie (or the client) export/download 15–25 of their best photos directly from Instagram or Facebook (one from each service category above, prioritizing colour variety) to drop into the Lovable build as real gallery content. Until then, use vibrant placeholder blocks clearly marked for image replacement.

---

## LOVABLE PROMPT (copy-paste ready)

```
Build a vibrant, single-page marketing website for "Angela Life Events," a full-service 
event planning and decor company based in Matatiele, Eastern Cape, South Africa.

BRAND FEEL
Angela Life Events is known for bold, colourful, joyful decor — think rich jewel tones 
(deep magenta, gold, emerald, burnt orange, royal purple) layered with elegant draping, 
florals, and table styling. The design should feel celebratory and premium, not corporate. 
Avoid generic minimalist SaaS aesthetics — this is a warm, maximalist, South African 
celebration brand. Use a hero background with a rich gradient or vivid photography, bold 
serif or display headings for section titles paired with a clean sans-serif body font, 
and generous use of colour accents throughout (not just black/white/one accent).

SECTIONS TO BUILD
1. Hero — Full-width hero with company name "Angela Life Events", tagline 
   "Bringing Every Celebration to Life in Matatiele", and a prominent "Book a Consultation" 
   / "Get a Quote" CTA button. Include a WhatsApp click-to-chat button as a secondary CTA.

2. About — Short warm intro paragraph: Angela Life Events is a Matatiele-based event 
   decor and planning company specializing in bringing colour, culture, and elegance to 
   every life milestone — from weddings and traditional ceremonies to birthdays, corporate 
   functions, and dignified memorial send-offs.

3. Services — Present as 4 distinct visual category cards, each with an icon, title, 
   and short description:
   - Weddings & Traditional Ceremonies (Weddings, uMembeso, Lobola Luncheons)
   - Life Celebrations (Birthdays — adult & kiddies, Anniversaries, Bridal & Baby Showers)
   - Corporate Events (Functions, launches, staff celebrations)
   - Memorial & Legacy Events (Dignified Send-Offs, Tombstone Unveilings)
   Each card should be clickable/expandable to show a bit more detail.

4. Gallery — A responsive vibrant photo grid/masonry layout with category filter tabs 
   matching the 4 service categories above. Use bold colour-block placeholder tiles 
   labeled clearly (e.g. "Wedding Decor Photo — Replace Me") so real Instagram/Facebook 
   photos can be swapped in later. Include a lightbox on click.

5. Why Choose Us — 3-4 short trust points as icon+text cards: e.g. "Locally Rooted in 
   Matatiele", "Cultural & Modern Expertise", "Full-Service Styling", "Every Detail 
   Considered".

6. Testimonials — A carousel/slider section with 2-3 placeholder client quote cards 
   (clearly marked as placeholder, to be replaced with real client reviews).

7. Contact / Booking — A contact form (Name, Event Type dropdown matching the 4 
   categories, Event Date, Message) plus directly visible WhatsApp number, phone number, 
   and Instagram/Facebook/TikTok social icons linking out. Include the Matatiele location 
   with a simple map embed placeholder.

8. Footer — Logo/name, quick nav links, social icons, and a small copyright line.

TECHNICAL NOTES
- Mobile-first responsive design — most of this brand's audience discovers them via 
  Instagram and TikTok on mobile.
- Smooth scroll navigation from a sticky top nav bar.
- Use subtle scroll-reveal animations on section entry to keep the vibrant feel dynamic, 
  not static.
- Keep load-fast: use optimized placeholder images, lazy-load the gallery.
- All CTAs should route to either a WhatsApp deep link, tel: link, or the contact form 
  — no dead buttons.
```

---

## Handoff Notes for Somie
- Once Lovable generates the base build, swap placeholder gallery tiles with real photos pulled from Instagram/Facebook (get client permission/export from Angela directly — the FB page is privacy-locked so we couldn't pull images ourselves).
- Confirm WhatsApp number, phone number, and exact service pricing structure with Angela before final copy pass — none of that was publicly available.
- This matches your usual downstream flow: Lovable build → review → push to OpenHands/Devin for any custom polish → Vercel deploy.
