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
      <section ref={heroRef} id="hero" className="relative h-[200dvh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden bg-black">
          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />

          <AnimatePresence>
            {!isSequenceLoading ? (
              <motion.div
                key={currentDishIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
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
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-950">
                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
              </div>
            )}
          </AnimatePresence>

          <div className="relative z-20 container h-full mx-auto px-6 flex items-center">
            <div className="w-full grid grid-cols-12 gap-8 items-center">
              <div className="col-span-12 lg:col-span-7 pt-20 lg:pt-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDishIndex}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <div className="overflow-hidden">
                      <motion.p
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl font-light tracking-[0.2em] text-primary uppercase mb-4"
                      >
                        {currentDish.subtitle}
                      </motion.p>
                    </div>

                    <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-[0.9] mb-6">
                      {currentDish.name}
                    </h1>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      className="max-w-xl text-base md:text-lg font-body leading-relaxed text-white/80 mb-10"
                    >
                      {currentDish.description}
                    </motion.p>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                      <Button variant="outline" size="lg" className="group rounded-full border-white/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white hover:text-black hover:border-white px-10 py-7 text-lg uppercase tracking-wide transition-all duration-300">
                        View Menu
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                      <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-7 text-lg uppercase tracking-wide font-semibold shadow-[0_0_20px_rgba(var(--primary),0.3)]">
                        Reserve Table
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden lg:block lg:col-span-1"></div>

              <div className="col-span-12 lg:col-span-4 flex flex-row lg:flex-col justify-between lg:justify-end items-center lg:items-end absolute lg:relative bottom-10 left-0 right-0 px-6 lg:bottom-auto lg:px-0 lg:right-auto z-30">

                {/* Navigation & Counter */}
                <div className="flex items-center gap-8 text-right">
                  <div className="hidden lg:flex flex-col items-center justify-center gap-6 text-white/50">
                    <button
                      onClick={handlePrev}
                      className="group flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] hover:text-white transition-colors disabled:opacity-30"
                      disabled={isChanging}
                    >
                      <span className="writing-vertical-lr rotate-180">Prev</span>
                      <div className="w-px h-12 bg-white/20 group-hover:bg-white transition-colors"></div>
                    </button>
                  </div>

                  <AnimatePresence mode="out-in">
                    <motion.div
                      key={currentDishIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className="relative"
                    >
                      <span className="font-headline text-[8rem] md:text-[12rem] leading-none font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
                        {String(currentDishIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="absolute top-0 left-0 font-headline text-[8rem] md:text-[12rem] leading-none font-bold text-white/10 blur-sm select-none">
                        {String(currentDishIndex + 1).padStart(2, '0')}
                      </span>
                    </motion.div>
                  </AnimatePresence>

                  <div className="hidden lg:flex flex-col items-center justify-center gap-6 text-white/50">
                    <button
                      onClick={handleNext}
                      className="group flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] hover:text-white transition-colors disabled:opacity-30"
                      disabled={isChanging}
                    >
                      <div className="w-px h-12 bg-white/20 group-hover:bg-white transition-colors"></div>
                      <span className="writing-vertical-lr rotate-180">Next</span>
                    </button>
                  </div>
                </div>

                {/* Mobile Nav Controls (Visible only on small screens) */}
                <div className="flex lg:hidden gap-6 text-white">
                  <button onClick={handlePrev} className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <button onClick={handleNext} className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 z-30 flex flex-col gap-6 hidden md:flex">
            <a href="#" className="text-white/40 hover:text-primary transition-colors hover:scale-110 transform duration-300">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href="#" className="text-white/40 hover:text-primary transition-colors hover:scale-110 transform duration-300">
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a href="#" className="text-white/40 hover:text-primary transition-colors hover:scale-110 transform duration-300">
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
