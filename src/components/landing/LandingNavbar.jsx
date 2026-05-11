import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const LandingNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-600/20">
                <span className="text-white font-bold text-xl">SH</span>
              </div>
              <span className="text-2xl font-bold text-surface-100 tracking-tight">SmartHostel</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${location.pathname === link.path ? 'text-brand-600' : 'text-surface-400 hover:text-brand-600'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/login" className="btn-primary px-6 py-2.5 text-sm shadow-lg shadow-brand-600/20">
              Login
            </Link>
            <Link to="/signup" className="btn-primary px-6 py-2.5 text-sm shadow-lg shadow-brand-600/20">
              Sign Up
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-surface-400 hover:text-brand-600 transition-colors"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass-card mx-4 mt-2 p-4 flex flex-col gap-4 animate-fade-in-up">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-base font-semibold text-surface-300 hover:text-brand-600"
            >
              {link.name}
            </Link>
          ))}
          <hr className="border-brand-500/10" />
          <Link to="/login" className="text-base font-semibold text-brand-600">Login</Link>
          <Link to="/signup" className="btn-primary w-full text-center py-3">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default LandingNavbar;
