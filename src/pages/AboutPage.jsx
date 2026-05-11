import LandingNavbar from '../components/landing/LandingNavbar';
import Amenities from '../components/landing/Amenities';
import StatsBar from '../components/landing/StatsBar';
import LandingFooter from '../components/landing/LandingFooter';

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <div className="pt-32 pb-16 bg-gradient-to-br from-indigo-50 to-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-black text-surface-100 mb-6 tracking-tight">
              About <span className="text-brand-600">SmartHostel</span>
            </h1>
            <p className="text-lg text-surface-400">
              We are dedicated to revolutionizing the way student housing is managed, focusing on transparency, security, and user experience.
            </p>
          </div>
        </div>
        <Amenities />
        <StatsBar />
        <section className="py-24 px-4 bg-surface-900/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-surface-100 mb-6">Our Mission</h2>
            <p className="text-surface-400 text-lg leading-relaxed">
              Our mission is to empower hostel administrators with the tools they need to provide a safe, organized, and enjoyable living environment for students. We believe that technology can bridge the gap between complex operations and seamless user satisfaction.
            </p>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
};

export default AboutPage;
