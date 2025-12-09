import { Button } from "@/components/ui/button";
import chefImg from "@assets/generated_images/executive_chef_plating_dish_in_kitchen.png";
import { Award, Leaf, Flame } from "lucide-react";

export default function ChefSection() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-lg overflow-hidden relative z-10">
              <img 
                src={chefImg} 
                alt="Executive Chef" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-primary/30 rounded-lg -z-0 hidden md:block" />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <span className="text-primary font-medium tracking-widest uppercase">Meet the Master</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
                Chef <span className="italic text-primary">Alessandro</span> Rossi
              </h2>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              With over 20 years of culinary excellence in Michelin-starred kitchens across Europe, 
              Chef Alessandro brings a philosophy of "Simplicity in Complexity" to Aurum.
              His dishes are a testament to the purity of ingredients, elevated by modern technique 
              and artistic presentation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
              <div className="space-y-2">
                <Award className="w-8 h-8 text-primary" />
                <h4 className="font-serif font-bold text-foreground">Award Winning</h4>
                <p className="text-sm text-muted-foreground">3 Michelin Stars experience</p>
              </div>
              <div className="space-y-2">
                <Leaf className="w-8 h-8 text-primary" />
                <h4 className="font-serif font-bold text-foreground">Sustainable</h4>
                <p className="text-sm text-muted-foreground">Locally sourced ingredients</p>
              </div>
              <div className="space-y-2">
                <Flame className="w-8 h-8 text-primary" />
                <h4 className="font-serif font-bold text-foreground">Modern</h4>
                <p className="text-sm text-muted-foreground">Innovative techniques</p>
              </div>
            </div>

            <div className="pt-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png" 
                alt="Chef Signature" 
                className="h-16 opacity-50 invert"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
