import { Link } from 'react-router-dom';
import { FaTwitter, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const LandingFooter = () => {
  return (
    <footer className="bg-surface-950 text-surface-400 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Changed to 3 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 items-start">
          
          {/* Logo + About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">SH</span>
              </div>
              <span className="text-xl font-bold text-black">SmartHostel</span>
            </Link>

            <p className="text-sm leading-relaxed max-w-xs">
              Modernizing hostel living with digital solutions that matter.
              Built for efficiency, designed for comfort.
            </p>

            <div className="flex gap-4">
              {[FaTwitter, FaLinkedin, FaGithub, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="hover:text-brand-600 transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:mx-auto">
            <h4 className="text-surface-400 font-bold mb-6">
              Quick Links
            </h4>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-brand-600 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-600 transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/features"
                  className="hover:text-brand-600 transition-colors"
                >
                  Features
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-brand-600 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:ml-auto w-full max-w-sm">
            <h4 className="text-surface-400 font-bold mb-6">
              Newsletter
            </h4>

            <p className="text-sm mb-4">
              Stay updated with our latest news and updates.
            </p>

            <div className="flex gap-2">
              <input
                type="email"
                className="bg-surface-900 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-600"
                placeholder="Email address"
              />

              <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 text-center text-xs">
          &copy; {new Date().getFullYear()} SmartHostel Management System.
          All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;