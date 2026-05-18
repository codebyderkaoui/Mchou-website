"use client";

import { useEffect, useState } from "react";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OurCraft } from "@/components/OurCraft";
import { SweetStory } from "@/components/SweetStory";
import { Reviews } from "@/components/Reviews";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { AiDescriptionTool } from "@/components/AiDescriptionTool";

const FRAME_COUNT = 240;
const BASE_URL = "https://omqaodalyvzbrvckcumi.supabase.co/storage/v1/object/public/assets/mchou/choux_frame_";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameStr = i.toString().padStart(4, "0");
      img.src = `${BASE_URL}${frameStr}.webp`;
      
      // Fallback to placeholder if image fails (Supabase link might be sensitive or change)
      img.onerror = () => {
        img.src = `https://placehold.co/1920x1080/1F1C14/F2CC5A?text=Frame+${frameStr}`;
      };

      img.onload = () => {
        loadedCount++;
        setProgress((loadedCount / FRAME_COUNT) * 100);
        if (loadedCount === FRAME_COUNT) {
          setImages(tempImages);
        }
      };
      tempImages.push(img);
    }
  }, []);

  return (
    <main className="relative min-h-screen">
      <LoadingScreen progress={progress} onComplete={() => setLoaded(true)} />
      
      {loaded && (
        <div className="animate-in fade-in duration-1000">
          <Navbar />
          <HeroSection images={images} />
          <OurCraft />
          <SweetStory />
          <Reviews />
          <ContactSection />
          <Footer />
          <AiDescriptionTool />
        </div>
      )}
    </main>
  );
}
