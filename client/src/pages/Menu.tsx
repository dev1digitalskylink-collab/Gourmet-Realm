import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { MENU_ITEMS, CATEGORIES } from "@/data/menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Starters");
  const [filterType, setFilterType] = useState<"all" | "veg" | "non-veg">("all");

  const filteredItems = MENU_ITEMS.filter(item => {
    const categoryMatch = item.category === activeCategory;
    const typeMatch = filterType === "all" 
      ? true 
      : filterType === "veg" ? item.isVeg : !item.isVeg;
    return categoryMatch && typeMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary">Our Menu</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our seasonally curated menu, featuring the finest ingredients prepared with passion and precision.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-lg transition-all duration-300 ${
                activeCategory === cat 
                  ? "bg-primary text-primary-foreground font-medium" 
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-6 mb-16 text-sm font-medium">
          <button 
            onClick={() => setFilterType("all")}
            className={`hover:text-primary transition-colors ${filterType === "all" ? "text-primary border-b border-primary" : "text-muted-foreground"}`}
          >
            All Items
          </button>
          <button 
            onClick={() => setFilterType("veg")}
            className={`hover:text-primary transition-colors ${filterType === "veg" ? "text-primary border-b border-primary" : "text-muted-foreground"}`}
          >
            Vegetarian
          </button>
          <button 
            onClick={() => setFilterType("non-veg")}
            className={`hover:text-primary transition-colors ${filterType === "non-veg" ? "text-primary border-b border-primary" : "text-muted-foreground"}`}
          >
            Non-Vegetarian
          </button>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group flex gap-6 items-start"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-baseline border-b border-dashed border-border pb-2">
                  <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xl font-semibold text-primary ml-4">${item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                {item.isVeg && <Badge variant="outline" className="text-green-500 border-green-500/20 bg-green-500/10 text-[10px] uppercase tracking-wider">Veg</Badge>}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No items found in this category.
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
