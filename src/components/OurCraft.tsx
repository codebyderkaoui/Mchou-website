"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function OurCraft() {
  const craftItems = [
    {
      title: "The Choux",
      description: "Hand-piped golden spheres, baked to a delicate crisp and filled with Madagascar vanilla bean crème.",
      image: PlaceHolderImages.find(i => i.id === 'craft-choux')?.imageUrl || "",
      hint: "choux pastry"
    },
    {
      title: "The Crepe",
      description: "Paper-thin, lacy edges, and a tender heart. Wrapped around fresh berries and artisanal ganache.",
      image: PlaceHolderImages.find(i => i.id === 'craft-crepes')?.imageUrl || "",
      hint: "crepe dessert"
    },
    {
      title: "The Waffle",
      description: "Deep-pocketed Belgian style, caramelized exterior, served warm with whipped honeycomb butter.",
      image: PlaceHolderImages.find(i => i.id === 'craft-waffles')?.imageUrl || "",
      hint: "waffle cream"
    }
  ];

  return (
    <section id="craft" className="py-24 px-6 bg-background relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <h2 className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-4">Our Craft</h2>
          <h3 className="text-4xl md:text-6xl font-headline font-black mb-6">Artisanal Dedication</h3>
          <p className="text-foreground/60 text-lg">
            Every creation at M Chou is a symphony of texture and taste, crafted daily in our open kitchen using the finest ingredients sourced globally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {craftItems.map((item, idx) => (
            <div key={idx} className="group">
              <div className="relative h-[400px] overflow-hidden rounded-2xl mb-6">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={item.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              <h4 className="text-2xl font-headline font-bold mb-3">{item.title}</h4>
              <p className="text-foreground/60 leading-relaxed font-body">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
