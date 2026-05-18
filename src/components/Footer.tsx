"use client";

import { Instagram, Facebook, Twitter, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background py-20 px-6 relative z-30 border-t border-border/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-logo tracking-tight leading-none mb-4 flex items-center justify-center md:justify-start">
              <span className="text-white inline-block -rotate-12 font-black">M</span>
              <span className="text-primary ml-1 font-bold">Chou</span>
            </h2>
            <p className="text-foreground/40 max-w-sm font-body">
              Crafting luxury dessert experiences since 2018. From our hands to your heart.
            </p>
          </div>

          <div className="flex gap-12 text-sm font-bold uppercase tracking-widest font-body">
            <div className="flex flex-col gap-4">
              <a href="#craft" className="hover:text-primary transition-colors">Our Craft</a>
              <a href="#story" className="hover:text-primary transition-colors">Sweet Story</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#reviews" className="hover:text-primary transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>

          <div className="flex gap-6">
            <Button variant="ghost" size="icon" className="rounded-full bg-card hover:text-primary">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-card hover:text-primary">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-card hover:text-primary">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/10 text-xs text-foreground/40 uppercase tracking-widest gap-8 font-body">
          <p>© 2024 M Chou Patisserie. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
          <Button variant="ghost" size="sm" onClick={scrollToTop} className="rounded-full hover:bg-primary hover:text-primary-foreground group font-bold">
            <ArrowUp className="h-4 w-4 mr-2" /> Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
}
