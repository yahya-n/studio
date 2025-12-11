import Header from '@/app/components/header';
import HeroSection from '@/app/components/hero-section';
import ExperienceSection from '@/app/components/experience-section';
import MenuSection from '@/app/components/menu-section';
import ChefSection from '@/app/components/chef-section';
import ReviewsSection from '@/app/components/reviews-section';
import LocationSection from '@/app/components/location-section';
import CtaSection from '@/app/components/cta-section';
import Footer from '@/app/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <MenuSection />
        <ChefSection />
        <ReviewsSection />
        <LocationSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
