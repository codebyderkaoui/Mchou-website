"use client";

import { useState } from "react";
import { generateDecadentDescription } from "@/ai/flows/generate-decadent-description";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function AiDescriptionTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({
    name: "Golden Truffle Choux",
    type: "Choux Pastry",
    ingredients: "24k gold leaf, dark truffle chocolate, sea salt caramel",
    flavors: "rich, earthy, ultra-luxurious"
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const output = await generateDecadentDescription({
        productName: formData.name,
        productType: formData.type,
        keyIngredients: formData.ingredients,
        flavorProfile: formData.flavors
      });
      setResult(output.description);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <Dialog>
        <DialogTrigger asChild>
          <Button className="h-14 w-14 rounded-full shadow-2xl bg-accent text-accent-foreground hover:scale-110 transition-transform">
            <Sparkles className="h-6 w-6" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md bg-background border-none shadow-2xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline font-black mb-4">Patisserie Copywriter AI</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 font-body">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40">Product Name</label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="bg-secondary border-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40">Type</label>
              <Input 
                value={formData.type} 
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="bg-secondary border-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40">Ingredients</label>
              <Input 
                value={formData.ingredients} 
                onChange={(e) => setFormData({...formData, ingredients: e.target.value})}
                className="bg-secondary border-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40">Flavor Profile</label>
              <Input 
                value={formData.flavors} 
                onChange={(e) => setFormData({...formData, flavors: e.target.value})}
                className="bg-secondary border-none"
              />
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={loading}
              className="w-full bg-primary text-primary-foreground font-bold h-12"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Craft Decadent Copy
            </Button>

            {result && (
              <div className="mt-6 p-4 bg-primary/10 rounded-xl border border-primary/20 animate-in fade-in slide-in-from-bottom-2">
                <p className="text-sm leading-relaxed italic text-foreground">"{result}"</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
