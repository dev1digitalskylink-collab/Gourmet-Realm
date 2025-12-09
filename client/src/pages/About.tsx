import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import chefImg from "@assets/generated_images/executive_chef_plating_dish_in_kitchen.png";
import interiorImg from "@assets/generated_images/luxury_dark_restaurant_interior_with_gold_accents.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={interiorImg} alt="Interior" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        <div className="relative z-10 text-center space-y-6 max-w-3xl px-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Our Story</h1>
          <p className="text-xl text-white/80 font-light">
            A journey of passion, tradition, and culinary innovation.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 space-y-32">
        {/* The Beginning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold text-primary">The Beginning</h2>
            <div className="w-20 h-1 bg-primary/50" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2024, Aurum was born from a desire to create a dining sanctuary where time stands still. 
              We believe that food is not just sustenance, but an art form that brings people together.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every detail, from the hand-picked gold cutlery to the acoustically engineered dining room, 
              has been meticulously curated to enhance your sensory experience.
            </p>
          </div>
          <div className="relative aspect-square">
            <div className="absolute inset-4 border border-primary/30 rounded-full animate-spin-slow" />
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
              alt="Restaurant detail" 
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>

        {/* The Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div className="order-2 md:order-1 h-[600px] overflow-hidden rounded-lg relative group">
             <img src={chefImg} alt="Chef" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
           </div>
           <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-4xl font-serif font-bold text-primary">Culinary Philosophy</h2>
            <div className="w-20 h-1 bg-primary/50" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              "We don't just cook; we compose."
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our kitchen operates on the principle of respect—respect for the ingredients, respect for the tradition, 
              and respect for the guest. We source 80% of our produce from local organic farms within a 50-mile radius, 
              ensuring that every bite captures the essence of the season.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
