import LandingNavbar from '../components/landing/LandingNavbar';
import ContactInfo from '../components/landing/ContactInfo';
import LandingFooter from '../components/landing/LandingFooter';

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <div className="pt-32 pb-16 bg-gradient-to-br from-emerald-50 to-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-black text-surface-100 mb-6 tracking-tight">
              Get in <span className="text-brand-600">Touch</span>
            </h1>
            <p className="text-lg text-surface-400">
              Have a question or need a custom solution? Reach out to our team and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
        <ContactInfo />
      </main>
      <LandingFooter />
    </div>
  );
};

export default ContactPage;
