"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function ContactSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message Sent",
        description: "We'll get back to you shortly with a sweet response!",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-secondary relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-4">Get In Touch</h2>
              <h3 className="text-4xl md:text-6xl font-headline font-black leading-tight">Let's Talk <br />Desserts</h3>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs text-foreground/40 mb-1">Visit Us</h4>
                  <p className="text-lg font-body">123 Pastry Lane, Golden Hills, NY 10001</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Phone className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs text-foreground/40 mb-1">Call Us</h4>
                  <p className="text-lg font-body">+1 (555) 0123-CHOU</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Clock className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs text-foreground/40 mb-1">Hours</h4>
                  <p className="text-lg font-body">Tue - Sun: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-3xl p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-foreground/60">Name</label>
                  <Input placeholder="Your Name" required className="bg-secondary border-none h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-foreground/60">Email</label>
                  <Input type="email" placeholder="Email Address" required className="bg-secondary border-none h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-foreground/60">Inquiry Type</label>
                <Select required>
                  <SelectTrigger className="bg-secondary border-none h-12">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="catering">Catering Event</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                    <SelectItem value="career">Career Opportunity</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-foreground/60">Message</label>
                <Textarea placeholder="How can we help?" className="bg-secondary border-none min-h-[150px]" required />
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-14 rounded-xl text-sm">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
