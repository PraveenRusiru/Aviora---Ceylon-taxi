import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { formatPhoneNumber } from '../utils';
import recLogo from '../assets/rec logo.png';

import SocialLinks from '../components/SocialLinks';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactItems = [
    {
      icon: MapPin,
      label: 'Address',
      content: (
        <address className="not-italic text-slate-500 space-y-1">
          <p>{siteConfig.contact.address.line1}</p>
          <p>{siteConfig.contact.address.line2}</p>
          <p>{siteConfig.contact.address.country}</p>
        </address>
      ),
    },
    {
      icon: Phone,
      label: 'Phone',
      content: (
        <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} className="text-slate-500 hover:text-brand-400 transition-colors">
          {formatPhoneNumber(siteConfig.contact.phone)}
        </a>
      ),
    },
    {
      icon: Mail,
      label: 'Email',
      content: (
        <a href={`mailto:${siteConfig.contact.email}`} className="text-slate-500 hover:text-brand-400 transition-colors">
          {siteConfig.contact.email}
        </a>
      ),
    },
    {
      icon: Clock,
      label: 'Hours',
      content: <p className="text-slate-500">24/7 - 365 Days a Year</p>,
    },
  ];

  return (
    <footer className="bg-brand-900 text-slate-300" role="contentinfo">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="group inline-flex items-center gap-3 mb-6" aria-label={`${siteConfig.company.name} - Home`}>
              <div className="bg-white rounded-xl p-1 shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <img
                  src={recLogo}
                  alt={siteConfig.company.name}
                  className="h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <span className="text-2xl font-display font-extrabold text-white tracking-tight group-hover:text-gold-400 transition-colors">
                Aviora <span className="text-gold-400">Ceylon</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-xs mb-6 leading-relaxed">{siteConfig.company.tagline}</p>
            <p className="text-slate-500 text-sm max-w-xs">{siteConfig.company.description}</p>
            <p className="mt-6 text-sm font-semibold text-gold-400">Follow us</p>
            <SocialLinks />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3">
                {siteConfig.footer.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-gold-400 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <nav aria-label="Support links">
              <ul className="space-y-3">
                {siteConfig.footer.supportLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-gold-400 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <dl className="space-y-5">
              {contactItems.map((item) => (
                <div key={item.label} className="flex gap-3">
                  <div className="flex-shrink-0 p-2">
                    <item.icon className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400 uppercase tracking-wide">{item.label}</dt>
                    <dd className="mt-1">{item.content}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 pt-8 border-t border-brand-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <p>&copy; {currentYear} {siteConfig.company.name}. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <Link to="/contact" className="hover:text-gold-400 transition-colors">Contact Us</Link>
              <Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link>
              <Link to="/book-now" className="hover:text-gold-400 transition-colors">Request a Quote</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;