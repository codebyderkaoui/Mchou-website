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
        <h1 className="text-5xl md:text-7xl font-logo tracking-tight mb-4">
          <span className="text-white inline-block -rotate-12">M</span>
          <span className="text-primary ml-1">Chou</span>
        </h1>
        <p className="text-xs tracking-[0.4em] uppercase opacity-40 font-body">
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
