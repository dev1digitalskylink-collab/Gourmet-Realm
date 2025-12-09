import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import imgSteak from "@assets/generated_images/gourmet_filet_mignon_on_black_plate.png";
import imgDessert from "@assets/generated_images/elegant_chocolate_dessert_with_gold_leaf.png";

// Override specific images for the highlights if needed, otherwise use MENU_ITEMS images
const highlights = [
  {
    ...MENU_ITEMS[3], // Filet Mignon
    image: imgSteak
  },
  {
    ...MENU_ITEMS[6], // Chocolate Sphere
    image: imgDessert
  },
  MENU_ITEMS[4] // Lobster
];

export default function MenuHighlights() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Signature <span className="text-primary italic">Creations</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Curated by our master chefs using the world's finest ingredients.
            </p>
          </div>
          <Link href="/menu">
            <Button variant="outline" className="group border-primary/20 hover:border-primary hover:bg-primary/5 text-primary">
              View Full Menu <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div key={item.id} className="group relative">
              <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-lg bg-card">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">{item.category}</span>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-white/70 line-clamp-2 mb-4 text-sm">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold text-white">${item.price}</span>
                    <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground">
                      Order
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
