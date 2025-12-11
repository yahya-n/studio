import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section id="reservations" className="py-24 sm:py-32 bg-secondary/30 dark:bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
           <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold">
            Taste the Extraordinary
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Your table is waiting. Reserve your seat for an unforgettable culinary experience that promises to delight your senses and redefine fine dining.
          </p>
          <Button size="lg" className="mt-10 rounded-full bg-primary text-primary-foreground px-10 text-lg">
            Book Now
          </Button>
        </div>
      </div>
    </section>
  );
}
