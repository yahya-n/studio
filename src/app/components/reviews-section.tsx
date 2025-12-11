import Image from 'next/image';
import { restaurantData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ReviewsSection() {
  const { title, items } = restaurantData.reviews;

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-secondary/30 dark:bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-body text-primary uppercase tracking-widest">{title}</p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {items.map((review) => {
                const image = PlaceHolderImages.find(img => img.id === review.logo);
                return (
                    <div key={review.source} className="flex flex-col items-center">
                        {image && (
                          <div className="relative h-10 w-32 grayscale opacity-60 dark:invert dark:opacity-80">
                            <Image
                                src={image.imageUrl}
                                alt={`${review.source} logo`}
                                fill
                                className="object-contain"
                                data-ai-hint={image.imageHint}
                            />
                          </div>
                        )}
                        <p className="mt-6 font-headline text-xl italic text-foreground/90">
                           "{review.comment}"
                        </p>
                    </div>
                )
            })}
        </div>
      </div>
    </section>
  );
}
