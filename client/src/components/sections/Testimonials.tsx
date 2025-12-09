import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const reviews = [
  {
    id: 1,
    name: "Eleanor Fitzgerald",
    role: "Food Critic",
    content: "An absolute triumph. The truffle arancini was a revelation, and the service was impeccable. Aurum sets a new standard for fine dining in the city.",
    rating: 5
  },
  {
    id: 2,
    name: "James Sterling",
    role: "Verified Guest",
    content: "The ambience is breathtaking. Perfect for our anniversary dinner. The Chef's special tasting menu is a must-try experience.",
    rating: 5
  },
  {
    id: 3,
    name: "Sarah Chen",
    role: "Local Guide",
    content: "Finally, a place that understands the balance of flavor and presentation. The cocktail menu complements the dishes perfectly.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold text-foreground">Guest Stories</h2>
          <div className="flex justify-center items-center gap-2">
            <div className="flex text-primary">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-muted-foreground font-medium">4.9/5 Average Rating</span>
          </div>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {reviews.map((review) => (
              <CarouselItem key={review.id} className="md:basis-1/1 lg:basis-1/1">
                <div className="p-4">
                  <Card className="bg-card border-none shadow-none">
                    <CardContent className="flex flex-col items-center text-center p-10 space-y-6">
                      <Quote className="w-12 h-12 text-primary/20" />
                      <p className="text-xl md:text-2xl font-serif italic text-foreground/90 leading-relaxed">
                        "{review.content}"
                      </p>
                      <div className="space-y-1">
                        <h4 className="font-bold text-primary uppercase tracking-widest text-sm">{review.name}</h4>
                        <p className="text-sm text-muted-foreground">{review.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
