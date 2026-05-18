"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

interface LoadingScreenProps {
  progress: number;
  onComplete: () => void;
}

export function LoadingScreen({ progress, onComplete }: LoadingScreenProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setShow(false);
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background text-foreground transition-opacity duration-1000">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-2 font-headline italic uppercase">
          <span className="text-white">M</span>
          <span className="text-primary"> CHOU</span>
        </h1>
        <p className="text-sm tracking-[0.3em] uppercase opacity-60 font-body">
          Patisserie d'Excellence
        </p>
      </div>

      <div className="w-64 md:w-80">
        <Progress value={progress} className="h-1 bg-muted" />
        <div className="mt-4 flex justify-between items-center text-xs uppercase tracking-widest opacity-40 font-body">
          <span>Crafting Your Experience</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
