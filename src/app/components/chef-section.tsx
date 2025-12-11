import Image from 'next/image';
import { restaurantData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ChefSection() {
  const { name, title, quote, bio, image: imageId } = restaurantData.chef;
  const image = PlaceHolderImages.find(img => img.id === imageId);

  return (
    <section id="chef" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            {image && (
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
                 <Image
                  src={image.imageUrl}
                  alt={`Portrait of ${name}`}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            )}
          </div>
          <div className="md:col-span-3">
            <h2 className="font-headline text-4xl sm:text-5xl font-bold">{name}</h2>
            <p className="font-body text-primary uppercase tracking-widest mt-2">{title}</p>
            <blockquote className="mt-8 pl-6 border-l-4 border-primary">
              <p className="font-headline text-2xl sm:text-3xl italic text-foreground">
                {quote}
              </p>
            </blockquote>
            <p className="mt-8 text-lg text-foreground/80 leading-relaxed">
              {bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
