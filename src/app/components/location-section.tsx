import { restaurantData } from '@/lib/data';
import { Clock, MapPin } from 'lucide-react';

export default function LocationSection() {
  const { address, hours } = restaurantData.location;

  return (
    <section id="location" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="font-body text-primary uppercase tracking-widest">Visit Us</p>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl mt-4 font-bold">
              Location & Hours
            </h2>
            <div className="mt-12 space-y-6">
                <div className="flex items-start gap-4">
                    <MapPin className="h-8 w-8 text-primary mt-1 shrink-0"/>
                    <div>
                        <h3 className="font-bold text-lg">Address</h3>
                        <p className="text-muted-foreground">{address}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Clock className="h-8 w-8 text-primary mt-1 shrink-0"/>
                    <div>
                        <h3 className="font-bold text-lg">Operating Hours</h3>
                        <p className="text-muted-foreground">{hours.weekday}</p>
                        <p className="text-muted-foreground">{hours.weekend}</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden flex items-center justify-center">
             <p className="text-muted-foreground">Map Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  );
}
