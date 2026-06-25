import HeroSection from '../components/home/HeroSection';
import BrandsMarquee from '../components/home/BrandsMarquee';
import ServicesSection from '../components/home/ServicesSection';
import ShowreelSection from '../components/home/ShowreelSection';
import PortfolioSection from '../components/home/PortfolioSection';
import CalculatorSection from '../components/home/CalculatorSection';
import ProcessTimeline from '../components/home/ProcessTimeline';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FooterCta from '../components/home/FooterCta';
import { CALENDLY_URL } from '../constants/navigation';

interface HomePageProps {
  navigateTo: (tab: string) => void;
}

export default function HomePage({ navigateTo }: HomePageProps) {
  return (
    <>
      <HeroSection navigateTo={navigateTo} calendlyUrl={CALENDLY_URL} />
      <BrandsMarquee />
      <ServicesSection />
      <ShowreelSection />
      <PortfolioSection />
      <CalculatorSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <FooterCta navigateTo={navigateTo} />
    </>
  );
}
