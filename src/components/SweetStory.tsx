"use client";

import Image from "next/image";

export function SweetStory() {
  return (
    <section id="story" className="py-24 px-6 bg-secondary relative z-30 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="https://picsum.photos/seed/mchou5/800/1000"
            alt="M Chou Bakery Story"
            fill
            className="object-cover"
            data-ai-hint="bakery shop"
          />
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-4">Sweet Story</h2>
            <h3 className="text-4xl md:text-6xl font-headline font-black leading-tight text-secondary-foreground">From a Mobile Cart <br />to a Culinary Icon</h3>
          </div>
          
          <div className="space-y-6 text-secondary-foreground/70 text-lg leading-relaxed font-body">
            <p>
              M Chou began as a dream on wheels—a vintage-inspired mobile cart serving the most decadent choux pastries at sunrise markets. Our philosophy was simple: perfection in every small batch.
            </p>
            <p>
              Today, while we've grown into a premium modern shop, that mobile cart vibe remains in our DNA. We believe in the theater of baking, the aroma of warm dough, and the joy of a perfectly drizzled sauce.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <span className="block text-3xl font-headline font-black text-primary">100%</span>
                <span className="text-xs uppercase tracking-widest font-bold text-secondary-foreground/60">Artisanal</span>
              </div>
              <div>
                <span className="block text-3xl font-headline font-black text-primary">Daily</span>
                <span className="text-xs uppercase tracking-widest font-bold text-secondary-foreground/60">Freshly Baked</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
