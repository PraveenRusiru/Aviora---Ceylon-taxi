import { trackWhatsAppClick } from '../utils/analytics';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { Container, Input, Button, Modal } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';
import { validateEmail, validateRequired, validatePhone } from '../features/booking/validation';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    applyMetaTags({
      title: '24/7 Sri Lanka Tourist Taxi Support & WhatsApp Booking | Aviora Ceylon',
      description: 'Get in touch with Aviora Ceylon for instant airport transfer quotes, custom multi-day tour planning, or 24/7 tourist support via WhatsApp, phone, or email.',
      keywords: 'sri lanka taxi contact, aviora ceylon whatsapp, colombo airport taxi phone number, private driver booking support, sri lanka travel inquiry',
      url: '/contact',
    });
    
    const schema = buildLocalBusinessSchema();
    injectJsonLd(schema);
  }, []);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    let error = null;
    switch (field) {
      case 'name':
        error = validateRequired(value, 'Name');
        break;
      case 'email':
        error = validateRequired(value, 'Email') || validateEmail(value);
        break;
      case 'phone':
        if (value) error = validatePhone(value);
        break;
      case 'message':
        error = validateRequired(value, 'Message');
        break;
    }
    setErrors(prev => ({ ...prev, [field]: error }));
    return !error;
  };

  const validateForm = () => {
    let isValid = true;
    
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (!error) isValid = false;
    });
    
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSubmitStatus('submitting');
    
    const message = `Hello Aviora Ceylon!
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

${formData.message}`;
    window.open(`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    trackWhatsAppClick('contact_form');
    
    setSubmitStatus('success');
    setShowSuccessModal(true);
    setErrors({});
    setTouched({});
  };

  const handleReset = () => {
    setSubmitStatus('idle');
    setShowSuccessModal(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Office',
      details: [
        siteConfig.contact.address.line1,
        siteConfig.contact.address.line2,
        siteConfig.contact.address.country,
      ],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: [siteConfig.contact.phone],
      action: {
        label: 'Call Now',
        href: `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`,
      },
    },
    {
      icon: Mail,
      title: 'Email',
      details: [siteConfig.contact.email],
      action: {
        label: 'Email Us',
        href: `mailto:${siteConfig.contact.email}`,
      },
    },
    {
      icon: Clock,
      title: 'Operating Hours',
      details: ['24 Hours, 7 Days a Week', '365 Days a Year'],
    },
  ];

  const subjectOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'booking', label: 'Booking Support' },
    { value: 'complaint', label: 'Complaint / Feedback' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'careers', label: 'Careers' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <>
      <Navbar />
      
      <main id="main-content">
        <section className="bg-brand-900 text-white py-20 lg:py-28" aria-labelledby="page-title">
          <Container>
            <motion.div
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
                Contact Us
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                Have questions? We'd love to hear from you. Reach out via phone, WhatsApp, email, or fill out the form below.
              </p>
            </motion.div>
          </Container>
        </section>

        <section className="py-16 lg:py-20" aria-labelledby="contact-form-heading">
          <Container>
            <motion.div
              className="grid lg:grid-cols-2 gap-10 lg:gap-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h2 id="contact-form-heading" className="text-3xl sm:text-4xl font-display font-bold text-brand-900 mb-6">
                  Send Us a Message
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Fill out the form and we'll get back to you within 24 hours. For urgent bookings, please use WhatsApp or call us directly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <Input
                      label="Full Name"
                      error={touched.name ? errors.name : undefined}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      required
                      id="name"
                      autoComplete="name"
                    />
                    <Input
                      label="Email Address"
                      error={touched.email ? errors.email : undefined}
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      required
                      id="email"
                      autoComplete="email"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <Input
                      label="Phone Number (Optional)"
                      error={touched.phone ? errors.phone : undefined}
                      type="tel"
                      placeholder="+94 7X XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      id="phone"
                      autoComplete="tel"
                    />
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      className="w-full px-4 py-3 bg-white border border-brand-200 rounded-lg text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all duration-200 min-h-[48px] appearance-none bg-no-repeat bg-right-4 bg-center"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E\")" }}
                    >
                      {subjectOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <Input
                    label="Message"
                    error={touched.message ? errors.message : undefined}
                    type="textarea"
                    placeholder="Tell us about your travel plans, questions, or feedback..."
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    required
                    id="message"
                    rows={5}
                  />

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={submitStatus === 'submitting'}
                      leftIcon={<Send className="h-5 w-5" />}
                      className="min-h-[52px]"
                    >
                      Continue in WhatsApp
                    </Button>
                    <Button
                      type="button"
                      variant="whatsapp"
                      size="lg"
                      fullWidth
                      leftIcon={<MessageSquare className="h-5 w-5" />}
                      asChild
                    >
                      <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full h-full">
                        WhatsApp Us
                      </a>
                    </Button>
                  </div>

                  <p className="text-center text-xs text-slate-500">
                    By submitting, you agree to our <a href="/privacy" className="text-brand-400 hover:underline">Privacy Policy</a>.
                  </p>
                </form>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white p-6 rounded-2xl border border-brand-100 hover:border-brand-200 hover:shadow-lg transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 p-3 bg-brand-100 rounded-xl">
                        <item.icon className="h-6 w-6 text-brand-400" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-brand-900 mb-2">{item.title}</h3>
                        <ul className="space-y-1 text-slate-600">
                          {item.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                        </ul>
                        {item.action && (
                          <a
                            href={item.action.href}
                            target={item.action.target}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-brand-400 hover:text-brand-300"
                          >
                            {item.action.label}
                            <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  className="bg-brand-100 border-brand-200 p-6 rounded-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-brand-400 rounded-xl">
                      <MessageSquare className="h-6 w-6 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-900">Prefer WhatsApp?</h3>
                      <p className="text-sm text-slate-600">Get instant responses from our team</p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-brand-400 text-brand-950 rounded-lg font-medium hover:bg-brand-300 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp Now
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </Container>
        </section>

        <section className="py-16 lg:py-20 bg-brand-50" aria-labelledby="faq-heading">
          <Container>
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <h2 id="faq-heading" className="text-3xl sm:text-4xl font-display font-bold text-brand-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-slate-600">Quick answers to common questions</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    q: 'How far in advance should I book?',
                    a: 'We recommend booking at least 24 hours in advance for airport transfers and 48 hours for intercity trips. However, we often accommodate last-minute requests based on availability.',
                  },
                  {
                    q: 'What payment methods do you accept?',
                    a: 'We accept cash (USD), major credit cards, and mobile payments. For advance bookings, we can send a secure payment link.',
                  },
                  {
                    q: 'Can I modify or cancel my booking?',
                    a: 'Yes, modifications are free up to 6 hours before pickup. Cancellations are free up to 24 hours before. See our Cancellation Policy for details.',
                  },
                  {
                    q: 'Do you provide child seats?',
                    a: 'Yes, child seats are available free of charge on request. Please mention this when booking so we can ensure availability.',
                  },
                  {
                    q: 'Is there a waiting charge for delays?',
                    a: 'We offer 60 minutes free waiting for airport transfers (flight tracking included). For other services, 15 minutes free waiting applies, then a nominal per-hour charge.',
                  },
                  {
                    q: 'Can you accommodate large groups?',
                    a: 'Absolutely! We have vans (8 passengers) and can arrange multiple vehicles for larger groups. Contact us for group booking discounts.',
                  },
                ].map((faq, index) => (
                  <motion.details
                    key={index}
                    className="group bg-white rounded-xl border border-brand-100 overflow-hidden"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                      <h3 className="font-medium text-brand-900 pr-8">{faq.q}</h3>
                      <svg className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-brand-100">
                      {faq.a}
                    </div>
                  </motion.details>
                ))}
              </div>
            </motion.div>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />

      <Modal
        isOpen={showSuccessModal}
        onClose={handleReset}
        title="Continue in WhatsApp"
        description="We'll get back to you within 24 hours"
        size="md"
      >
        <div className="text-center py-4">
          <motion.div
            className="mx-auto mb-4 w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <CheckCircle className="h-8 w-8 text-emerald-500" aria-hidden="true" />
          </motion.div>
          <h3 className="text-xl font-semibold text-brand-900 mb-2">Thank You!</h3>
          <p className="text-slate-600 mb-6">Your enquiry is ready in WhatsApp. Press Send there to deliver it to our team. If WhatsApp did not open, use the WhatsApp contact link on this page.</p>
          <Button variant="primary" onClick={handleReset}>
            Close
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default Contact;