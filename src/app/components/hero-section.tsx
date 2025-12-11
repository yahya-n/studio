'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, LoaderCircle } from 'lucide-react';
import { restaurantData, type Dish } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/icons';
import LoadingScreen from './loading-screen';

const getFrameUrl = (templateUrl: string, frame: number): string => {
  const paddedFrame = String(frame).padStart(3, '0');
  return templateUrl.replace(/frame_\d{3,}/, `frame_${paddedFrame}`);
};

function useImagePreloader(imageUrls: string[]) {
  const [progress, setProgress] = React.useState(0);
  const [isPreloading, setIsPreloading] = React.useState(true);

  React.useEffect(() => {
    setIsPreloading(true);
    let loadedCount = 0;
    const totalImages = imageUrls.length;

    if (totalImages === 0) {
      setProgress(100);
      setIsPreloading(false);
      return;
    }

    const imagePromises = imageUrls.map(src => {
      return new Promise<void>((resolve, reject) => {
        const img = document.createElement('img');
        img.src = src;
        img.onload = () => {
          loadedCount++;
          setProgress((loadedCount / totalImages) * 100);
          resolve();
        };
        img.onerror = reject;
      });
    });
    
    Promise.all(imagePromises)
      .then(() => {
        setTimeout(() => setIsPreloading(false), 500); 
      })
      .catch(error => {
        console.error("Failed to preload images", error);
        setIsPreloading(false);
      });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUrls.join(',')]);

  return { progress, isPreloading };
}


export default function HeroSection() {
  const heroRef = React.useRef<HTMLDivElement>(null);
  const [currentDishIndex, setCurrentDishIndex] = React.useState(0);
  const [currentFrame, setCurrentFrame] = React.useState(0);
  const [isChanging, setIsChanging] = React.useState(false);
  const [loadingComplete, setLoadingComplete] = React.useState(false);
  const [isSequenceLoading, setIsSequenceLoading] = React.useState(true);

  const dishes = restaurantData.signatureDishes;
  const currentDish = dishes[currentDishIndex];

  const imageUrls = React.useMemo(() => 
    Array.from({ length: currentDish.frameCount }, (_, i) => getFrameUrl(currentDish.webpSequenceUrl, i))
  , [currentDish]);

  const { progress, isPreloading } = useImagePreloader(imageUrls);

  React.useEffect(() => {
    setIsSequenceLoading(isPreloading);
  }, [isPreloading]);

  React.useEffect(() => {
    if (!isSequenceLoading && !loadingComplete) {
       setTimeout(() => setLoadingComplete(true), 500);
    }
  }, [isSequenceLoading, loadingComplete]);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current || isChanging || isSequenceLoading) return;

      const { top, height } = heroRef.current.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      const scrollPercent = Math.max(0, Math.min(1, (-top) / scrollableHeight));
      
      const frame = Math.floor(scrollPercent * (currentDish.frameCount - 1));
      setCurrentFrame(frame);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentDish.frameCount, isChanging, isSequenceLoading]);
  
  const changeDish = (newIndex: number) => {
    if (isChanging || newIndex === currentDishIndex) return;

    setIsChanging(true);
    setTimeout(() => {
      setCurrentDishIndex(newIndex);
      setCurrentFrame(0);
      setIsChanging(false);
    }, 500);
  };
  
  const handlePrev = () => {
    changeDish((currentDishIndex - 1 + dishes.length) % dishes.length);
  };

  const handleNext = () => {
    changeDish((currentDishIndex + 1) % dishes.length);
  };
  
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    <>
      <LoadingScreen progress={progress} loadingComplete={loadingComplete} />
      <section ref={heroRef} id="hero" className="relative h-[200dvh] text-primary-foreground">
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />

          <AnimatePresence>
            {!isSequenceLoading ? (
              <motion.div
                key={currentDishIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={getFrameUrl(currentDish.webpSequenceUrl, currentFrame)}
                  alt={currentDish.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            ) : (
               <div className="absolute inset-0 flex items-center justify-center bg-black">
                 <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
               </div>
            )}
          </AnimatePresence>
          
          <div className="relative z-20 container h-full mx-auto px-4 flex items-center">
            <div className="w-full grid grid-cols-12 gap-8 items-center">
              <div className="col-span-12 md:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDishIndex}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter">
                      {currentDish.name}
                    </h1>
                    <p className="mt-4 text-lg font-light tracking-widest text-primary-foreground/80">
                      {currentDish.subtitle}
                    </p>
                    <p className="mt-6 max-w-md text-base md:text-lg font-body leading-relaxed text-primary-foreground/90">
                      {currentDish.description}
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
                      <Button variant="outline" size="lg" className="rounded-full border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-background px-8">
                        View Menu
                      </Button>
                      <Button size="lg" className="rounded-full bg-primary text-primary-foreground px-8">
                        Reserve Table
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden md:block md:col-span-2"></div>
              
              <div className="col-span-12 md:col-span-5 flex justify-end items-center absolute md:relative bottom-16 right-4 md:bottom-auto md:right-auto">
                 <div className="flex items-center gap-4 md:gap-6 text-right">
                    <AnimatePresence mode="out-in">
                       <motion.div
                        key={currentDishIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.4 }}
                        className="font-headline text-7xl md:text-9xl font-bold text-primary-foreground/80"
                       >
                         {String(currentDishIndex + 1).padStart(2, '0')}
                       </motion.div>
                    </AnimatePresence>
                    <div className="flex flex-col items-center justify-center gap-2 md:gap-4 text-primary-foreground/70">
                       <button onClick={handlePrev} className="text-xs uppercase tracking-widest hover:text-primary transition-colors disabled:opacity-50" disabled={isChanging}>Prev</button>
                       <div className="h-10 md:h-16 w-px bg-primary-foreground/30"></div>
                       <button onClick={handleNext} className="text-xs uppercase tracking-widest hover:text-primary transition-colors disabled:opacity-50" disabled={isChanging}>Next</button>
                    </div>
                 </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-6">
              <InstagramIcon className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
              <TikTokIcon className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
              <FacebookIcon className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
          </div>
        </div>
      </section>
    </>
  );
}
