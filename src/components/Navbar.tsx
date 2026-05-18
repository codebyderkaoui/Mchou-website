"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Force the theme based on component state
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", "craft", "story", "reviews", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const navLinks = [
    { name: "Our Craft", id: "craft" },
    { name: "Sweet Story", id: "story" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        scrolled ? "bg-background/90 backdrop-blur-md border-b py-3" : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-2">
        <a href="#hero" className="font-logo text-3xl tracking-tight leading-none group flex items-center">
          <span className="text-white inline-block -rotate-12 transition-transform group-hover:-rotate-[20deg] font-black">M</span>
          <span className="text-primary ml-1 font-bold">Chou</span>
        </a>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={cn(
              "text-sm uppercase tracking-widest transition-colors font-body",
              activeSection === link.id
                ? "text-primary font-bold"
                : "text-foreground/70 hover:text-primary"
            )}
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="rounded-full text-foreground/70 hover:text-primary"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
    </nav>
  );
}
