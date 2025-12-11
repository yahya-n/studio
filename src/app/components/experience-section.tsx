import Image from 'next/image';
import { restaurantData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ExperienceSection() {
  const { title, headline, description } = restaurantData.experience;
  const image = PlaceHolderImages.find(img => img.id === 'experience-image');

  return (
    <section id="experience" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <p className="font-body text-primary uppercase tracking-widest">{title}</p>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl mt-4 font-bold">
              {headline}
            </h2>
            <p className="mt-8 text-lg text-foreground/80 leading-relaxed">
              {description}
            </p>
          </div>
          <div className="order-1 lg:order-2">
            {image && (
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-2xl">
                 <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
