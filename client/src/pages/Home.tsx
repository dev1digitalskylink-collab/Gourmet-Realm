import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import MenuHighlights from "@/components/sections/MenuHighlights";
import ChefSection from "@/components/sections/ChefSection";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <MenuHighlights />
        <ChefSection />
        <Testimonials />
        
        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="container relative z-10 mx-auto px-6 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif font-bold">Ready for an unforgettable evening?</h2>
            <p className="text-xl max-w-2xl mx-auto opacity-90">Book your table now and let us take you on a culinary journey.</p>
            <a href="/reservation" className="inline-block bg-black text-white px-10 py-4 text-lg font-medium rounded hover:bg-black/80 transition-colors">
              Reserve Your Table
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
