import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useNavbarVisibility } from '../hooks';
import recLogo from '../assets/rec logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isVisible = useNavbarVisibility(100);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const navLinks = siteConfig.navLinks;

  return (
    <>
      <motion.header
        className={`
          fixed top-0 left-0 right-0 z-40 transition-all duration-300
          ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <nav className="container-custom pl-0 sm:pl-2 lg:pl-4" aria-label="Main navigation">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link
              to="/"
              onClick={handleLogoClick}
              className="group flex min-w-0 items-center gap-2.5 sm:gap-3 lg:-ml-16 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none rounded-lg select-none"
              aria-label={`${siteConfig.company.name} - Home`}
            >
              <img
                src={recLogo}
                alt={siteConfig.company.name}
                className="h-14 sm:h-16 lg:h-20 w-auto shrink-0 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
              />
              <span className="whitespace-nowrap font-display font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight text-brand-900 group-hover:text-brand-700 transition-colors">
                {siteConfig.company.name}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={handleNavClick}
                  className={`
                    text-sm font-medium transition-colors duration-200
                    relative py-2 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none select-none
                    ${location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href))
                      ? 'text-brand-400'
                      : 'text-brand-700 hover:text-brand-400'
                    }
                  `}
                  aria-current={location.pathname === link.href ? 'page' : undefined}
                >
                  {link.label}
                  {location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href)) && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-400"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-400 transition-colors outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <Link
                to="/book-now"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-gold-500 text-brand-950 hover:bg-gold-400 transition-all duration-200 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none active:scale-95 shadow-sm select-none"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Book Now</span>
              </Link>
            </div>

            <button
              className="lg:hidden p-2 text-brand-700 hover:text-brand-400 rounded-lg hover:bg-brand-100 transition-colors outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                id="mobile-menu"
                className="lg:hidden overflow-hidden bg-white border-t border-brand-100"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <div className="px-4 py-4 space-y-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={handleNavClick}
                      className={`
                        block px-3 py-2.5 rounded-lg text-base font-medium transition-colors outline-none focus:outline-none focus:ring-0 focus-visible:outline-none
                        ${location.pathname === link.href ? 'bg-brand-100 text-brand-700' : 'text-brand-700 hover:bg-brand-50 hover:text-brand-400'}
                      `}
                      aria-current={location.pathname === link.href ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-brand-100 flex flex-col gap-3">
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-3 px-3 py-2.5 text-brand-700 hover:text-brand-400 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      <span>{siteConfig.contact.phone}</span>
                    </a>
                    <Link
                      to="/book-now"
                      onClick={handleNavClick}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-lg bg-gold-500 text-brand-950 hover:bg-gold-400 transition-all duration-200 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none active:scale-98 shadow-sm select-none"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Book Now</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      <div className="h-20 lg:h-24" aria-hidden="true" />
    </>
  );
};

export default Navbar;