import { useState, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const WhatsAppWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasInteracted(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = (customMessage = null) => {
    const message = customMessage || siteConfig.whatsapp.defaultMessage;
    const url = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsExpanded(false);
  };

  const quickMessages = [
    { label: 'Airport Transfer', message: 'Hi! I need an airport transfer from Bandaranaike International Airport (CMB).' },
    { label: 'Intercity Ride', message: 'Hi! I would like to book an intercity transfer.' },
    { label: 'Day Tour', message: 'Hi! I am interested in booking a day tour.' },
    { label: 'Custom Inquiry', message: 'Hi! I have a custom travel inquiry.' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50" aria-label="WhatsApp support">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="absolute bottom-0 right-16 w-80 bg-white rounded-2xl shadow-xl border border-brand-100 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            role="dialog"
            aria-label="WhatsApp chat options"
          >
            <div className="bg-emerald-500 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">Chat with us on WhatsApp</p>
                  <p className="text-emerald-100 text-xs">Typically replies within minutes</p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close chat options"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-3 space-y-2 max-h-60 overflow-y-auto">
              {quickMessages.map((quick, index) => (
                <motion.button
                  key={quick.label}
                  onClick={() => handleWhatsAppClick(quick.message)}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-brand-50 transition-colors text-sm text-brand-700 border border-brand-100 hover:border-brand-200 flex items-center gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Send className="h-4 w-4 text-emerald-500 flex-shrink-0" aria-hidden="true" />
                  <span>{quick.label}</span>
                </motion.button>
              ))}
              <button
                onClick={() => handleWhatsAppClick()}
                className="w-full text-left px-4 py-3 rounded-lg bg-brand-50 border border-brand-200 text-brand-700 hover:bg-brand-100 transition-colors flex items-center gap-3 text-sm"
              >
                <MessageSquare className="h-4 w-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
                <span>Custom Message</span>
              </button>
            </div>
            <div className="px-4 py-3 border-t border-brand-100 bg-brand-50">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Open in WhatsApp App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          relative h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-emerald-500
          flex items-center justify-center shadow-xl
          hover:shadow-2xl hover:bg-emerald-600 transition-all duration-300
          focus:outline-none focus:ring-4 focus:ring-emerald-500/50
        `}
        aria-expanded={isExpanded}
        aria-label={isExpanded ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare className="h-7 w-7 sm:h-8 sm:w-8 text-white" aria-hidden="true" />

        <AnimatePresence>
          {hasInteracted && !isExpanded && (
            <motion.div
              className="absolute -right-3 -top-3 h-6 w-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
            >
              1
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="absolute -inset-1 rounded-full bg-emerald-500/30"
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
      </motion.button>
    </div>
  );
};

export default WhatsAppWidget;