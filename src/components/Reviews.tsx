"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Reviews() {
  const testimonials = [
    {
      name: "Sophia Lorenza",
      role: "Food Critic",
      text: "The Signature Choux is nothing short of a masterpiece. The contrast between the crisp shell and the ethereal cream is divine.",
      stars: 5
    },
    {
      name: "Marcus Chen",
      role: "Pastry Enthusiast",
      text: "Never had crepes this delicate outside of Paris. The Belgian chocolate drizzle is rich without being overwhelming.",
      stars: 5
    },
    {
      name: "Elena Rodriguez",
      role: "Local Foodie",
      text: "M Chou has changed my weekend routine. Their loaded waffles are the best treat you can give yourself.",
      stars: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 px-6 bg-background relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-4">What Foodies Say</h2>
          <h3 className="text-4xl md:text-6xl font-headline font-black">Sweet Praises</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-secondary/50 border-none shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <CardContent className="p-10 space-y-6">
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="italic text-lg text-foreground/80 font-body leading-relaxed">
                  "{t.text}"
                </p>
                <div>
                  <h4 className="font-bold text-foreground uppercase tracking-widest text-sm">{t.name}</h4>
                  <p className="text-xs text-foreground/40 font-body">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
