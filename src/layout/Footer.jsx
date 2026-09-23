import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  Award,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { formatPhoneNumber } from '../utils';
import recLogo from '../assets/rec logo.png';

const Facebook = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth="2" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth="2" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" strokeWidth="2" />
  </svg>
);

const Twitter = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const Youtube = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.93 33.58 33.58 0 0 1 17.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.93 33.58 33.58 0 0 1-17.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
    { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
    { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
    { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
  ];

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
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 hover:text-gold-400 transition-colors rounded-lg hover:bg-brand-800"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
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
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Licensed by {siteConfig.footer.license.authority}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Reg: {siteConfig.footer.license.number}</span>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <Link to="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</Link>
              <Link to="/cancellation" className="hover:text-gold-400 transition-colors">Cancellation Policy</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;