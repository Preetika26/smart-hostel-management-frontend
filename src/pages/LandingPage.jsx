import LandingNavbar from '../components/landing/LandingNavbar';
import Hero from '../components/landing/Hero';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import Amenities from '../components/landing/Amenities';
import StatsBar from '../components/landing/StatsBar';
import Testimonials from '../components/landing/Testimonials';
import ContactInfo from '../components/landing/ContactInfo';
import LandingFooter from '../components/landing/LandingFooter';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <LandingNavbar />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <FeaturesGrid />
        <Amenities />
        <Testimonials />
        <ContactInfo />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
