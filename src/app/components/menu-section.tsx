import Image from 'next/image';
import { restaurantData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import DishImageGenerator from './dish-image-generator';

export default function MenuSection() {
  const { title, headline, items } = restaurantData.menu;

  return (
    <section id="menu" className="py-24 sm:py-32 bg-secondary/30 dark:bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-body text-primary uppercase tracking-widest">{title}</p>
          <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl mt-4 font-bold">
            {headline}
          </h2>
        </div>

        <div className="mt-20">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {items.map((item, index) => {
                const image = PlaceHolderImages.find(img => img.id === item.image);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-colors duration-300 group">
                        <CardContent className="flex flex-col items-center justify-center p-0">
                          {image && (
                            <div className="w-full aspect-square relative">
                              <Image
                                src={image.imageUrl}
                                alt={item.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                data-ai-hint={image.imageHint}
                              />
                            </div>
                          )}
                           <div className="p-6 text-center w-full">
                              <h3 className="font-headline text-2xl font-semibold">{item.name}</h3>
                              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                           </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex"/>
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>

        <div className="mt-24">
          <DishImageGenerator />
        </div>

      </div>
    </section>
  );
}
