import LandingNavbar from '../components/landing/LandingNavbar';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import LandingFooter from '../components/landing/LandingFooter';

const FeaturesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <div className="pt-32 pb-16 bg-gradient-to-br from-brand-50 to-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-black text-surface-100 mb-6 tracking-tight">
              Powerful Features for <br /> <span className="text-brand-600">Smart Operations</span>
            </h1>
            <p className="text-lg text-surface-400">
              Discover how SmartHostel simplifies every aspect of hostel management with our cutting-edge digital modules.
            </p>
          </div>
        </div>
        <FeaturesGrid />
      </main>
      <LandingFooter />
    </div>
  );
};

export default FeaturesPage;
