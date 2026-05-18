"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  images: HTMLImageElement[];
}

export function HeroSection({ images }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const render = (index: number) => {
      const img = images[index];
      if (!img) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;

      const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, x, y, newWidth, newHeight);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(frameIndex);
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight * 4; 
      const scrollPercent = Math.min(Math.max(scrollY / maxScroll, 0), 0.99);
      const newIndex = Math.floor(scrollPercent * images.length);
      
      if (newIndex !== frameIndex) {
        setFrameIndex(newIndex);
        render(newIndex);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [images, frameIndex]);

  return (
    <section id="hero" className="parallax-container" ref={containerRef}>
      <div className="hero-sticky">
        <canvas ref={canvasRef} className="absolute inset-0 z-0" />
        
        {/* Overlay Night Violet Gradient for readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-background/80 via-background/20 to-transparent pointer-events-none" />

        {/* Content Overlay */}
        <div className="relative z-20 h-full flex items-center px-6 md:px-20 max-w-7xl">
          <div className="space-y-6 max-w-xl">
            <div className="space-y-2">
              <h2 className="text-primary font-body uppercase tracking-[0.4em] text-xs md:text-sm font-bold">
                Gourmet Choux Pastry
              </h2>
              <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tighter uppercase leading-none">
                Signature <br /> <span className="text-primary">Creations</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl font-body text-foreground/80 leading-relaxed max-w-lg">
              Crisp, golden choux pastry shells bursting with dynamic layers of velvet pastry cream, 
              light airy waffles, and delicate crepes finished with premium chocolate drizzles.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" variant="outline" className="rounded-full px-10 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all font-bold uppercase tracking-widest text-xs">
                View Menu
              </Button>
              <Button size="lg" className="rounded-full px-10 bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-bold uppercase tracking-widest text-xs" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Social Icons Bottom Center */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8 text-foreground/40">
          <Instagram className="h-5 w-5 hover:text-primary transition-colors cursor-pointer" />
          <Facebook className="h-5 w-5 hover:text-primary transition-colors cursor-pointer" />
          <Twitter className="h-5 w-5 hover:text-primary transition-colors cursor-pointer" />
        </div>
      </div>
    </section>
  );
}
