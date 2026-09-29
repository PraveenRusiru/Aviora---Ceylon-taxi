import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Mail, MessageSquare, Car, Loader2, CheckCircle, AlertCircle, X, Luggage } from 'lucide-react';
import { Button, Input, Select } from '../../components/ui';
import VehicleSelector from './VehicleSelector';
import { useGoogleFormSubmit } from '../../hooks';
import { validateBookingForm, getDefaultFormData, countryCodeOptions, normalizePhoneNumber, luggageOptions } from './validation';
import { siteConfig, vehicleTypes } from '../../data/siteConfig';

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

const childOptions = Array.from({ length: 9 }, (_, i) => ({
  value: String(i),
  label: i === 0 ? 'No Children' : `${i} Child${i > 1 ? 'ren' : ''}`,
}));

const BookingFormContent = ({ formRef, formData, errors, touched, submitStatus, isSubmitting, whatsappUrl, handleChange, handleBlur, handleSubmit, handleWhatsAppFallback, handleReset }) => {
  const fields = [
    {
      name: 'pickupLocation',
      label: 'Pickup Location',
      type: 'text',
      placeholder: 'e.g., Colombo Fort, Hotel Name, Airport',
      icon: MapPin,
      required: true,
      autoComplete: 'address-line1',
    },
    {
      name: 'dropoffLocation',
      label: 'Drop-off Location',
      type: 'text',
      placeholder: 'e.g., Kandy, Galle, Sigiriya, Hotel Name',
      icon: MapPin,
      required: true,
      autoComplete: 'address-line2',
    },
    {
      name: 'waypoint',
      label: 'Waypoint (Optional)',
      type: 'text',
      placeholder: 'e.g., Stop at Pinnawala Elephant Orphanage',
      icon: MapPin,
      required: false,
      autoComplete: 'address-line3',
    },
    {
      name: 'pickupDate',
      label: 'Pickup Date',
      type: 'date',
      min: today,
      icon: Calendar,
      required: true,
    },
    {
      name: 'pickupTime',
      label: 'Pickup Time',
      type: 'select',
      options: timeOptions.map(t => ({ value: t, label: t })),
      placeholder: 'Select time',
      icon: Clock,
      required: true,
    },
    {
      name: 'adults',
      label: 'Adults',
      type: 'select',
      options: passengerOptions,
      icon: Users,
      required: true,
    },
    {
      name: 'children',
      label: 'Children',
      type: 'select',
      options: childOptions,
      icon: Users,
      required: true,
    },
    {
      name: 'luggage',
      label: 'Luggage / Bags',
      type: 'select',
      options: luggageOptions,
      icon: Luggage,
      required: false,
    },
    {
      name: 'whatsappNumber',
      label: 'WhatsApp Number',
      type: 'tel',
      placeholder: '7X XXX XXXX',
      icon: MessageSquare,
      required: true,
      autoComplete: 'tel',
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'your@email.com',
      icon: Mail,
      required: true,
      autoComplete: 'email',
    },
  ];

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
      {submitStatus === 'idle' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fields.map((field) => (
              <div key={field.name} className={field.name === 'waypoint' ? 'md:col-span-2' : ''}>
                {field.name === 'whatsappNumber' ? (
                  <div>
                    <label htmlFor={field.name} className="block text-sm font-medium text-brand-700 mb-1.5">
                      {field.label} {field.required && <span className="text-brand-400" aria-hidden="true">*</span>}
                    </label>
                    <div className="flex gap-2 items-start">
                      <div className="w-[125px] shrink-0">
                        <Select
                          label=""
                          options={countryCodeOptions}
                          value={formData.countryCode || '+94'}
                          onChange={(e) => handleChange('countryCode', e.target.value)}
                          onBlur={() => handleBlur('countryCode')}
                          id="countryCode"
                          aria-label="Country calling code"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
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
                        />
                      </div>
                    </div>
                  </div>
                ) : field.type === 'select' ? (
                  <Select
                    label={field.label}
                    error={touched[field.name] ? errors[field.name] : undefined}
                    options={field.options}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    onBlur={() => handleBlur(field.name)}
                    required={field.required}
                    id={field.name}
                    aria-invalid={touched[field.name] && !!errors[field.name]}
                  />
                ) : (
                  <Input
                    label={field.label}
                    error={touched[field.name] ? errors[field.name] : undefined}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    onBlur={() => handleBlur(field.name)}
                    required={field.required}
                    id={field.name}
                    min={field.min}
                    autoComplete={field.autoComplete}
                    aria-invalid={touched[field.name] && !!errors[field.name]}
                  />
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="label-field">Vehicle Type <span className="text-amber-500">*</span></label>
            <VehicleSelector
              selectedVehicle={formData.vehicleType}
              onSelectVehicle={(id) => handleChange('vehicleType', id)}
            />
            {touched.vehicleType && errors.vehicleType && (
              <motion.p className="mt-1.5 text-sm text-red-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {errors.vehicleType}
              </motion.p>
            )}
          </div>

          <div>
            <Input
              label="Notes & Special Requests (Optional)"
              type="textarea"
              placeholder="Flight number (e.g. UL 504), child baby seat needed, surfboard, extra luggage, or special pickup notes..."
              value={formData.specialRequests || formData.notes || ''}
              onChange={(e) => {
                handleChange('specialRequests', e.target.value);
                handleChange('notes', e.target.value);
              }}
              rows={3}
              id="specialRequests"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              leftIcon={<Car className="h-5 w-5" />}
              className="min-h-13"
            >
              Submit Booking
            </Button>
            <Button
              type="button"
              variant="whatsapp"
              size="lg"
              fullWidth
              onClick={handleWhatsAppFallback}
              leftIcon={<MessageSquare className="h-5 w-5" />}
              className="min-h-13"
              disabled={submitStatus === 'submitting'}
            >
              Book via WhatsApp
            </Button>
          </div>

          <p className="text-center text-xs text-slate-500">
            By submitting, you agree to our <a href="/terms" className="text-amber-600 hover:underline">Terms</a> and <a href="/privacy" className="text-amber-600 hover:underline">Privacy Policy</a>.
          </p>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {submitStatus === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="text-center py-8"
          >
            <motion.div
              className="mx-auto mb-4 w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <CheckCircle className="h-8 w-8 text-emerald-500" aria-hidden="true" />
            </motion.div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Booking Submitted!</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              We've received your booking request. Since the form submission is best-effort, please confirm on WhatsApp to ensure we have all your details.
            </p>
            <Button
              variant="whatsapp"
              size="lg"
              fullWidth
              leftIcon={<MessageSquare className="h-5 w-5" />}
              onClick={handleWhatsAppFallback}
              className="min-h-13"
            >
              Confirm on WhatsApp
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              className="mt-3"
              onClick={handleReset}
            >
              Make Another Booking
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {submitStatus === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="text-center py-8"
          >
            <motion.div
              className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <AlertCircle className="h-8 w-8 text-red-500" aria-hidden="true" />
            </motion.div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Submission Issue</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              There was an issue submitting your booking. Please use WhatsApp to send your details directly — we'll respond within minutes.
            </p>
            <Button
              variant="whatsapp"
              size="lg"
              fullWidth
              leftIcon={<MessageSquare className="h-5 w-5" />}
              onClick={handleWhatsAppFallback}
              className="min-h-13"
            >
              Send via WhatsApp
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              className="mt-3"
              onClick={() => setSubmitStatus('idle')}
            >
              Try Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
};

const BookingForm = ({ isOpen, onClose, onSuccess, inline = false }) => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(getDefaultFormData());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const { submitBooking, isSubmitting } = useGoogleFormSubmit();

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    const validation = validateBookingForm(updated);
    if (field === 'whatsappNumber' && !String(value).trim()) {
      validation.errors.whatsappNumber = 'WhatsApp number is required';
    }
    if (field === 'email' && !String(value).trim()) {
      validation.errors.email = 'Email is required';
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
    if (field === 'whatsappNumber' && !String(formData.whatsappNumber).trim()) {
      validation.errors.whatsappNumber = 'WhatsApp number is required';
    }
    if (field === 'email' && !String(formData.email).trim()) {
      validation.errors.email = 'Email is required';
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

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const pickupParam = params.get('pickup') || params.get('pickupLocation') || params.get('from');
      const dropoffParam = params.get('dropoff') || params.get('dropoffLocation') || params.get('to');
      const vehicleParam = params.get('vehicle') || params.get('vehicleType');

      setFormData(prev => ({
        ...prev,
        ...(pickupParam ? { pickupLocation: pickupParam } : {}),
        ...(dropoffParam ? { dropoffLocation: dropoffParam } : {}),
        ...(vehicleParam ? { vehicleType: vehicleParam } : {}),
      }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateBookingForm(formData);
    if (!formData.whatsappNumber || !String(formData.whatsappNumber).trim()) {
      validation.errors.whatsappNumber = 'WhatsApp number is required';
      validation.isValid = false;
    }
    if (!formData.email || !String(formData.email).trim()) {
      validation.errors.email = 'Email is required';
      validation.isValid = false;
    }

    setErrors(validation.errors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (!validation.isValid || Object.keys(validation.errors).length > 0) {
      const firstErrorField = formRef.current?.querySelector('[aria-invalid="true"]');
      firstErrorField?.focus();
      return;
    }

    setSubmitStatus('submitting');
    const normalizedPhone = normalizePhoneNumber(formData.whatsappNumber, formData.countryCode || '+94');
    const notesContent = (formData.notes || formData.specialRequests || '').trim();
    const submitData = {
      ...formData,
      whatsappNumber: normalizedPhone,
      contactNumber: normalizedPhone,
      luggage: formData.luggage !== undefined && formData.luggage !== '' ? formData.luggage : '1',
      notes: notesContent,
      specialRequests: notesContent,
    };
    const result = await submitBooking(submitData);
    
    if (result.success) {
      setSubmitStatus('success');
      setWhatsappUrl(result.whatsappUrl);
      onSuccess?.(formData);
      setFormData(getDefaultFormData());
      setTouched({});
      setErrors({});
    } else {
      setSubmitStatus('error');
    }
  };

  const handleWhatsAppFallback = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
    onClose?.();
  };

  const handleReset = () => {
    setFormData(getDefaultFormData());
    setErrors({});
    setTouched({});
    setSubmitStatus('idle');
    setWhatsappUrl('');
  };

  useEffect(() => {
    if (isOpen || inline) {
      handleReset();
      setTimeout(() => formRef.current?.querySelector('input')?.focus(), 100);
    }
  }, [isOpen, inline]);

  if (inline) {
    return (
      <BookingFormContent
        formRef={formRef}
        formData={formData}
        errors={errors}
        touched={touched}
        submitStatus={submitStatus}
        isSubmitting={isSubmitting}
        whatsappUrl={whatsappUrl}
        handleChange={handleChange}
        handleBlur={handleBlur}
        handleSubmit={handleSubmit}
        handleWhatsAppFallback={handleWhatsAppFallback}
        handleReset={handleReset}
      />
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="fixed inset-0 bg-slate-900/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden transform"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Book Your Ride</h2>
                <p className="mt-1 text-sm text-slate-500">Fill in your travel details and we'll confirm your booking</p>
              </div>
              <motion.button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close modal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </div>
            <div className="p-6">
              <BookingFormContent
                formRef={formRef}
                formData={formData}
                errors={errors}
                touched={touched}
                submitStatus={submitStatus}
                isSubmitting={isSubmitting}
                whatsappUrl={whatsappUrl}
                handleChange={handleChange}
                handleBlur={handleBlur}
                handleSubmit={handleSubmit}
                handleWhatsAppFallback={handleWhatsAppFallback}
                handleReset={handleReset}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingForm;