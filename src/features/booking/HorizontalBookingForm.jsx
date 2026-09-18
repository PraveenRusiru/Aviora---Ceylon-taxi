import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, MessageSquare, Car, ArrowRight, AlertCircle, Phone } from 'lucide-react';
import { Button, Input, Select } from '../../components/ui';
import { useGoogleFormSubmit } from '../../hooks';
import { validateBookingForm, getDefaultFormData, normalizePhoneNumber } from './validation';
import { vehicleTypes } from '../../data/siteConfig';
import { useToast } from '../../components/ui';

const today = new Date().toISOString().split('T')[0];

const timeOptions = Array.from({ length: 24 }, (_, i) =>
  `${String(i).padStart(2, '0')}:00`
).concat(
  Array.from({ length: 24 }, (_, i) =>
    `${String(i).padStart(2, '0')}:30`
  )
).sort();

const passengerOptions = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1} ${i === 0 ? 'Passenger' : 'Passengers'}`,
}));

const vehicleOptions = vehicleTypes.map(v => ({
  value: v.id,
  label: `${v.name} — ${v.capacity}`,
}));

const countryCodeOptions = [
  { value: '+94', label: '+94 (SL)' },
  { value: '+1', label: '+1 (US/CA)' },
  { value: '+44', label: '+44 (UK)' },
  { value: '+61', label: '+61 (AU)' },
  { value: '+65', label: '+65 (SG)' },
  { value: '+971', label: '+971 (AE)' },
  { value: '+91', label: '+91 (IN)' },
  { value: '+86', label: '+86 (CN)' },
  { value: '+81', label: '+81 (JP)' },
  { value: '+82', label: '+82 (KR)' },
  { value: '+49', label: '+49 (DE)' },
  { value: '+33', label: '+33 (FR)' },
  { value: '+39', label: '+39 (IT)' },
  { value: '+31', label: '+31 (NL)' },
  { value: '+41', label: '+41 (CH)' },
  { value: '+46', label: '+46 (SE)' },
  { value: '+47', label: '+47 (NO)' },
  { value: '+45', label: '+45 (DK)' },
  { value: '+358', label: '+358 (FI)' },
];

const destinationOptions = [
  { value: 'Bandaranaike International Airport (CMB)', label: 'Bandaranaike International Airport (CMB)' },
  { value: 'Colombo Fort', label: 'Colombo Fort' },
  { value: 'Colombo City Center', label: 'Colombo City Center' },
  { value: 'Mount Lavinia', label: 'Mount Lavinia' },
  { value: 'Dehiwala', label: 'Dehiwala' },
  { value: 'Moratuwa', label: 'Moratuwa' },
  { value: 'Panadura', label: 'Panadura' },
  { value: 'Kalutara', label: 'Kalutara' },
  { value: 'Bentota', label: 'Bentota' },
  { value: 'Hikkaduwa', label: 'Hikkaduwa' },
  { value: 'Galle', label: 'Galle' },
  { value: 'Unawatuna', label: 'Unawatuna' },
  { value: 'Mirissa', label: 'Mirissa' },
  { value: 'Weligama', label: 'Weligama' },
  { value: 'Matara', label: 'Matara' },
  { value: 'Tangalle', label: 'Tangalle' },
  { value: 'Hambantota', label: 'Hambantota' },
  { value: 'Kataragama', label: 'Kataragama' },
  { value: 'Yala National Park', label: 'Yala National Park' },
  { value: 'Ella', label: 'Ella' },
  { value: 'Haputale', label: 'Haputale' },
  { value: 'Bandarawela', label: 'Bandarawela' },
  { value: 'Nuwara Eliya', label: 'Nuwara Eliya' },
  { value: 'Kandy', label: 'Kandy' },
  { value: 'Peradeniya', label: 'Peradeniya' },
  { value: 'Matale', label: 'Matale' },
  { value: 'Dambulla', label: 'Dambulla' },
  { value: 'Sigiriya', label: 'Sigiriya' },
  { value: 'Habarana', label: 'Habarana' },
  { value: 'Polonnaruwa', label: 'Polonnaruwa' },
  { value: 'Anuradhapura', label: 'Anuradhapura' },
  { value: 'Mihintale', label: 'Mihintale' },
  { value: 'Jaffna', label: 'Jaffna' },
  { value: 'Trincomalee', label: 'Trincomalee' },
  { value: 'Nilaveli', label: 'Nilaveli' },
  { value: 'Uppuveli', label: 'Uppuveli' },
  { value: 'Batticaloa', label: 'Batticaloa' },
  { value: 'Pasikuda', label: 'Pasikuda' },
  { value: 'Kalpitiya', label: 'Kalpitiya' },
  { value: 'Puttalam', label: 'Puttalam' },
  { value: 'Chilaw', label: 'Chilaw' },
  { value: 'Negombo', label: 'Negombo' },
  { value: 'Katunayake', label: 'Katunayake' },
  { value: 'Kurunegala', label: 'Kurunegala' },
  { value: 'Ratnapura', label: 'Ratnapura' },
  { value: 'Balangoda', label: 'Balangoda' },
  { value: 'Embilipitiya', label: 'Embilipitiya' },
  { value: 'Udawalawe', label: 'Udawalawe' },
  { value: 'Monaragala', label: 'Monaragala' },
  { value: 'Ampara', label: 'Ampara' },
  { value: 'Arugam Bay', label: 'Arugam Bay' },
  { value: 'Other (specify in notes)', label: 'Other (specify in notes)' },
];

const HorizontalBookingForm = ({ onSuccess }) => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(() => getDefaultFormData());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { submitBooking } = useGoogleFormSubmit();
  const { toast } = useToast();

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    const validation = validateBookingForm(updated);
    if (field === 'contactNumber' && !String(value).trim()) {
      validation.errors.contactNumber = 'Phone number is required';
    }

    setErrors(prev => {
      const next = { ...prev };
      if (validation.errors[field]) {
        next[field] = validation.errors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const validation = validateBookingForm(formData);
    if (field === 'contactNumber' && !String(formData.contactNumber).trim()) {
      validation.errors.contactNumber = 'Phone number is required';
    }

    setErrors(prev => {
      const next = { ...prev };
      if (validation.errors[field]) {
        next[field] = validation.errors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateBookingForm(formData);
    if (!formData.contactNumber || !String(formData.contactNumber).trim()) {
      validation.errors.contactNumber = 'Phone number is required';
      validation.isValid = false;
    }

    setErrors(validation.errors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (!validation.isValid || Object.keys(validation.errors).length > 0) {
      const firstErrorField = formRef.current?.querySelector('[aria-invalid="true"]');
      firstErrorField?.focus();
      return;
    }

    const submitData = {
      ...formData,
      contactNumber: normalizePhoneNumber(formData.contactNumber, formData.countryCode || '+94'),
    };

    console.log('Submitting form data:', submitData);

    setIsSubmitting(true);
    const result = await submitBooking(submitData);

    if (result.success) {
      toast.success('Booking saved to Google Sheets! Redirecting to WhatsApp...');
      onSuccess?.(formData);
      setWhatsappUrl(result.whatsappUrl);
      setTimeout(() => {
        if (result.whatsappUrl) window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
      }, 1500);
    } else {
      toast.error('Failed to save booking. Please try again or use WhatsApp.');
    }
    setIsSubmitting(false);
  };

  const handleWhatsAppFallback = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  useEffect(() => {
    setTimeout(() => formRef.current?.querySelector('input, select')?.focus(), 100);
  }, []);

  const fields = [
    {
      name: 'pickupLocation',
      label: 'Pickup Location',
      type: 'select',
      options: destinationOptions,
      placeholder: 'Select pickup location',
      icon: MapPin,
      required: true,
    },
    {
      name: 'dropoffLocation',
      label: 'Drop-off Location',
      type: 'select',
      options: destinationOptions,
      placeholder: 'Select drop-off location',
      icon: MapPin,
      required: true,
    },
    {
      name: 'pickupDate',
      label: 'Date',
      type: 'date',
      min: today,
      icon: Calendar,
      required: true,
    },
    {
      name: 'pickupTime',
      label: 'Time',
      type: 'select',
      options: timeOptions.map(t => ({ value: t, label: t })),
      placeholder: 'Select time',
      icon: Clock,
      required: true,
    },
    {
      name: 'adults',
      label: 'Passengers',
      type: 'select',
      options: passengerOptions,
      icon: Users,
      required: true,
    },
    {
      name: 'contactNumber',
      label: 'Contact Number',
      type: 'tel',
      placeholder: '7X XXX XXXX',
      icon: Phone,
      required: true,
      autoComplete: 'tel',
    },
    {
      name: 'vehicleType',
      label: 'Vehicle Type',
      type: 'select',
      options: vehicleOptions,
      placeholder: 'Select vehicle',
      icon: Car,
      required: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-white/15 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-4 md:p-6 lg:p-8 mx-auto max-w-[1700px]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-emerald-500/10 rounded-3xl" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center gap-2 text-white/70 text-sm mb-6">
          <Car className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span className="font-medium">Book your ride in seconds</span>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
{fields.map((field) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className={field.name === 'pickupLocation' ? 'sm:col-span-2 lg:col-span-5' :
                          field.name === 'dropoffLocation' ? 'sm:col-span-2 lg:col-span-5' :
                          field.name === 'pickupDate' ? 'sm:col-span-2 lg:col-span-1' :
                          field.name === 'pickupTime' ? 'lg:col-span-1' :
                          field.name === 'adults' ? 'lg:col-span-2' :
                          field.name === 'contactNumber' ? 'lg:col-span-6' :
                          field.name === 'vehicleType' ? 'lg:col-span-4' : ''}
              >
                <label htmlFor={field.name} className="block text-xs font-medium text-white/90 mb-2">
                  {field.label} <span className="text-amber-400" aria-hidden="true">*</span>
                </label>
                <div className="relative group">
                  {field.icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-amber-400 transition-colors pointer-events-none">
                      <field.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                  {field.type === 'select' ? (
                    <Select
                      label=""
                      error={touched[field.name] ? errors[field.name] : undefined}
                      options={field.options}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      onBlur={() => handleBlur(field.name)}
                      required={field.required}
                      id={field.name}
                      aria-invalid={touched[field.name] && !!errors[field.name]}
                      className="pl-11 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-amber-400 focus:ring-amber-400/50 hover:border-white/30 transition-all duration-200"
                    />
                  ) : field.type === 'date' ? (
                    <input
                      type="date"
                      id={field.name}
                      min={field.min}
                      value={formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      onBlur={() => handleBlur(field.name)}
                      required={field.required}
                      className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 hover:border-white/30 transition-all duration-200 text-sm"
                      aria-invalid={touched[field.name] && !!errors[field.name]}
                    />
                  ) : field.name === 'contactNumber' ? (
<div className="flex gap-2">
                        <Select
                          label=""
                          options={countryCodeOptions}
                          placeholder="Code"
                          value={formData.countryCode || '+94'}
                          onChange={(e) => handleChange('countryCode', e.target.value)}
                          onBlur={() => handleBlur('countryCode')}
                          required={field.required}
                          id={`${field.name}-country`}
                          aria-invalid={touched[field.name] && !!errors[field.name]}
                          className="w-16 pl-2 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-amber-400 focus:ring-amber-400/50 hover:border-white/30 transition-all duration-200"
                        />
                        <Input
                          label=""
                          error={touched[field.name] ? errors[field.name] : undefined}
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.name]}
                          onChange={(e) => handleChange(field.name, e.target.value)}
                          onBlur={() => handleBlur(field.name)}
                          required={field.required}
                          id={field.name}
                          autoComplete={field.autoComplete}
                          aria-invalid={touched[field.name] && !!errors[field.name]}
                          className="flex-1 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-amber-400 focus:ring-amber-400/50 hover:border-white/30 transition-all duration-200"
                        />
                      </div>
                  ) : (
                    <Input
                      label=""
                      error={touched[field.name] ? errors[field.name] : undefined}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      onBlur={() => handleBlur(field.name)}
                      required={field.required}
                      id={field.name}
                      autoComplete={field.autoComplete}
                      aria-invalid={touched[field.name] && !!errors[field.name]}
                      className="pl-11 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-amber-400 focus:ring-amber-400/50 hover:border-white/30 transition-all duration-200"
                    />
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="lg:col-span-2 flex items-end gap-3"
            >
              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                isLoading={isSubmitting}
                leftIcon={<MessageSquare className="h-4 w-4" />}
                className="min-h-[52px] w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300"
              >
                Book Online
              </Button>
              <Button
                type="button"
                variant="whatsapp"
                size="md"
                fullWidth
                onClick={handleWhatsAppFallback}
                leftIcon={<MessageSquare className="h-4 w-4" />}
                className="min-h-[52px] w-full bg-emerald-500/20 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 hover:border-emerald-500/50 transition-all"
              >
                Send via WhatsApp
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/10"
          >
            <p className="text-center sm:text-left text-xs text-white/60">
              By submitting, you agree to our{' '}
              <a href="/terms" className="text-amber-400 hover:text-amber-300 underline">Terms</a>{' '}
              and{' '}
              <a href="/privacy" className="text-amber-400 hover:text-amber-300 underline">Privacy Policy</a>.
            </p>
          </motion.div>
        </form>
      </div>
    </motion.div>
  );
};

export default HorizontalBookingForm;