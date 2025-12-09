import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { MENU_ITEMS } from "@/data/menu";
import interiorImg from "@assets/generated_images/luxury_dark_restaurant_interior_with_gold_accents.png";
import chefImg from "@assets/generated_images/executive_chef_plating_dish_in_kitchen.png";

const GALLERY_IMAGES = [
  interiorImg,
  chefImg,
  ...MENU_ITEMS.map(item => item.image)
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-primary mb-4">Gallery</h1>
          <p className="text-muted-foreground">A visual journey through our atmosphere and cuisine.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map((src, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div className="break-inside-avoid overflow-hidden rounded-lg cursor-zoom-in group relative">
                  <img 
                    src={src} 
                    alt={`Gallery ${index}`} 
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 bg-transparent border-none">
                <img 
                  src={src} 
                  alt={`Gallery ${index}`} 
                  className="w-full h-full object-contain max-h-[90vh] rounded-lg"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
