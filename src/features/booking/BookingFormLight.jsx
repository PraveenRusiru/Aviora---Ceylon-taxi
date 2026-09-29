import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, MessageSquare, Car, ArrowRight, Phone, Luggage, FileText, Loader2 } from 'lucide-react';
import { Input, Select } from '../../components/ui';
import { useGoogleFormSubmit } from '../../hooks';
import { validateBookingForm, getDefaultFormData, normalizePhoneNumber, countryCodeOptions, luggageOptions } from './validation';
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

const BookingFormLight = ({ onSuccess }) => {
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

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const pickupParam = params.get('pickup') || params.get('pickupLocation') || params.get('from');
      const dropoffParam = params.get('dropoff') || params.get('dropoffLocation') || params.get('to');
      const vehicleParam = params.get('vehicle') || params.get('vehicleType');
      const dateParam = params.get('date') || params.get('pickupDate');
      const timeParam = params.get('time') || params.get('pickupTime');

      setFormData(prev => ({
        ...prev,
        ...(pickupParam ? { pickupLocation: pickupParam } : {}),
        ...(dropoffParam ? { dropoffLocation: dropoffParam } : {}),
        ...(vehicleParam ? { vehicleType: vehicleParam } : {}),
        ...(dateParam ? { pickupDate: dateParam } : {}),
        ...(timeParam ? { pickupTime: timeParam } : {}),
      }));
    }
    setTimeout(() => formRef.current?.querySelector('input, select')?.focus(), 100);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const actualPickup = (formData.pickupLocation === 'Other (specify in notes)' && formData.customPickupLocation)
      ? `Other: ${formData.customPickupLocation}`
      : (formData.pickupLocation || formData.customPickupLocation || '').trim();

    const actualDropoff = (formData.dropoffLocation === 'Other (specify in notes)' && formData.customDropoffLocation)
      ? `Other: ${formData.customDropoffLocation}`
      : (formData.dropoffLocation || formData.customDropoffLocation || '').trim();

    const formToValidate = {
      ...formData,
      pickupLocation: actualPickup,
      dropoffLocation: actualDropoff,
    };

    const validation = validateBookingForm(formToValidate);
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

    const normalizedPhone = normalizePhoneNumber(formData.contactNumber, formData.countryCode || '+94');
    const notesContent = (formData.notes || formData.specialRequests || '').trim();

    const submitData = {
      ...formData,
      pickupLocation: actualPickup,
      pickup_location: actualPickup,
      pickup: actualPickup,
      dropoffLocation: actualDropoff,
      dropoff_location: actualDropoff,
      dropoff: actualDropoff,
      contactNumber: normalizedPhone,
      whatsappNumber: normalizedPhone,
      luggage: formData.luggage !== undefined && formData.luggage !== '' ? formData.luggage : '1',
      notes: notesContent,
      specialRequests: notesContent,
    };

    // 1. Open WhatsApp immediately on button click
    const waUrl = getWhatsAppUrl(submitData);
    setWhatsappUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    toast.success('Opening WhatsApp & saving your booking to Google Sheets...');

    // 2. Concurrently save to Google Sheets in background
    setIsSubmitting(true);
    try {
      const result = await submitBooking(submitData);
      if (result.success) {
        onSuccess?.(submitData);
        setFormData(getDefaultFormData());
        setTouched({});
        setErrors({});
      }
    } catch (err) {
      console.error('Failed to save to Google Sheets:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppFallback = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-2xl overflow-hidden mx-auto max-w-5xl"
    >
      {/* Header Section */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-850 to-brand-900 border-b-2 border-gold-400/50 px-6 md:px-8 lg:px-10 py-8 md:py-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gold-500/20 text-gold-300 border border-gold-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
            <Car className="h-4 w-4 text-gold-400" aria-hidden="true" />
            <span>Fast & Transparent Booking</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2 leading-tight">
            Book Your Ride in <span className="text-gold-400">Seconds</span>
          </h2>
          <p className="text-base text-slate-200">
            Enter your travel details below for instant confirmation & guaranteed best fixed rates
          </p>
        </div>
      </div>

      {/* Form Section */}
      <form ref={formRef} onSubmit={handleSubmit} className="p-6 md:p-8 lg:p-10" noValidate>
        {/* Step 1: Location & Date */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-brand-900 mb-6 flex items-center gap-2">
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gold-100 text-gold-800 border border-gold-300 font-extrabold text-sm">
              1
            </div>
            Trip Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {/* Pickup Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <label htmlFor="pickupLocation" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <MapPin className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <div className="relative group">
                <Select
                  label=""
                  error={touched.pickupLocation ? errors.pickupLocation : undefined}
                  options={destinationOptions}
                  placeholder="Select pickup location"
                  value={formData.pickupLocation}
                  onChange={(e) => handleChange('pickupLocation', e.target.value)}
                  onBlur={() => handleBlur('pickupLocation')}
                  required
                  id="pickupLocation"
                  aria-invalid={touched.pickupLocation && !!errors.pickupLocation}
                  className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
                />
              </div>
              {formData.pickupLocation === 'Other (specify in notes)' && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5"
                >
                  <Input
                    type="text"
                    placeholder="Type your exact pickup hotel or address..."
                    value={formData.customPickupLocation || ''}
                    onChange={(e) => handleChange('customPickupLocation', e.target.value)}
                    className="bg-white border-2 border-gold-400 font-medium text-brand-900 shadow-sm"
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Drop-off Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <label htmlFor="dropoffLocation" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <MapPin className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Drop-off Location <span className="text-red-500">*</span>
              </label>
              <div className="relative group">
                <Select
                  label=""
                  error={touched.dropoffLocation ? errors.dropoffLocation : undefined}
                  options={destinationOptions}
                  placeholder="Select drop-off location"
                  value={formData.dropoffLocation}
                  onChange={(e) => handleChange('dropoffLocation', e.target.value)}
                  onBlur={() => handleBlur('dropoffLocation')}
                  required
                  id="dropoffLocation"
                  aria-invalid={touched.dropoffLocation && !!errors.dropoffLocation}
                  className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
                />
              </div>
            </motion.div>

            {/* Date */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <label htmlFor="pickupDate" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Calendar className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Date <span className="text-red-500">*</span>
              </label>
              <Input
                error={touched.pickupDate ? errors.pickupDate : undefined}
                type="date"
                placeholder="Select date"
                value={formData.pickupDate}
                onChange={(e) => handleChange('pickupDate', e.target.value)}
                onBlur={() => handleBlur('pickupDate')}
                required
                id="pickupDate"
                min={today}
                aria-invalid={touched.pickupDate && !!errors.pickupDate}
                inputClassName="bg-slate-50 border-2 border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 font-medium"
              />
            </motion.div>

            {/* Time */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <label htmlFor="pickupTime" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Clock className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Time <span className="text-red-500">*</span>
              </label>
              <Select
                label=""
                error={touched.pickupTime ? errors.pickupTime : undefined}
                options={timeOptions.map(t => ({ value: t, label: t }))}
                placeholder="Select time"
                value={formData.pickupTime}
                onChange={(e) => handleChange('pickupTime', e.target.value)}
                onBlur={() => handleBlur('pickupTime')}
                required
                id="pickupTime"
                aria-invalid={touched.pickupTime && !!errors.pickupTime}
                className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
              />
            </motion.div>
          </div>
        </div>

        {/* Step 2: Passengers, Luggage & Vehicle */}
        <div className="mb-8 pb-8 border-b border-slate-200">
          <h3 className="text-lg font-bold text-brand-900 mb-6 flex items-center gap-2">
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gold-100 text-gold-800 border border-gold-300 font-extrabold text-sm">
              2
            </div>
            Passengers, Luggage & Contact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {/* Passengers */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
            >
              <label htmlFor="adults" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Users className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Passengers <span className="text-red-500">*</span>
              </label>
              <Select
                label=""
                error={touched.adults ? errors.adults : undefined}
                options={passengerOptions}
                value={formData.adults}
                onChange={(e) => handleChange('adults', e.target.value)}
                onBlur={() => handleBlur('adults')}
                required
                id="adults"
                aria-invalid={touched.adults && !!errors.adults}
                className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
              />
            </motion.div>

            {/* Luggage Bags Count */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.28 }}
            >
              <label htmlFor="luggage" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Luggage className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Luggage / Bags
              </label>
              <Select
                label=""
                error={touched.luggage ? errors.luggage : undefined}
                options={luggageOptions}
                value={formData.luggage}
                onChange={(e) => handleChange('luggage', e.target.value)}
                onBlur={() => handleBlur('luggage')}
                id="luggage"
                aria-invalid={touched.luggage && !!errors.luggage}
                className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
              />
            </motion.div>

            {/* Vehicle Type */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <label htmlFor="vehicleType" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Car className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Vehicle Type <span className="text-red-500">*</span>
              </label>
              <Select
                label=""
                error={touched.vehicleType ? errors.vehicleType : undefined}
                options={vehicleOptions}
                placeholder="Select vehicle"
                value={formData.vehicleType}
                onChange={(e) => handleChange('vehicleType', e.target.value)}
                onBlur={() => handleBlur('vehicleType')}
                required
                id="vehicleType"
                aria-invalid={touched.vehicleType && !!errors.vehicleType}
                className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
              />
            </motion.div>

            {/* Contact Number with Country Code */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="md:col-span-3"
            >
              <label htmlFor="contactNumber" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <Phone className="h-4 w-4 inline mr-1.5 text-brand-600" />
                WhatsApp / Phone Number <span className="text-red-500">*</span>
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
                    className="bg-slate-50 border-2 border-slate-200 text-brand-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 transition-all duration-200 font-medium"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Input
                    error={touched.contactNumber ? errors.contactNumber : undefined}
                    type="tel"
                    placeholder="7X XXX XXXX"
                    value={formData.contactNumber}
                    onChange={(e) => handleChange('contactNumber', e.target.value)}
                    onBlur={() => handleBlur('contactNumber')}
                    required
                    id="contactNumber"
                    autoComplete="tel"
                    aria-invalid={touched.contactNumber && !!errors.contactNumber}
                    inputClassName="bg-slate-50 border-2 border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 font-medium"
                  />
                </div>
              </div>
            </motion.div>

            {/* Notes / Special Requests Area */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.38 }}
              className="md:col-span-3"
            >
              <label htmlFor="notes" className="block text-sm font-semibold text-brand-900 mb-2.5">
                <FileText className="h-4 w-4 inline mr-1.5 text-brand-600" />
                Notes & Special Requests (Optional)
              </label>
              <Input
                type="textarea"
                rows={3}
                id="notes"
                placeholder="Flight number (e.g., UL 504), child baby seat needed, surfboard, extra pickup stops, or any other notes..."
                value={formData.notes || formData.specialRequests || ''}
                onChange={(e) => {
                  handleChange('notes', e.target.value);
                  handleChange('specialRequests', e.target.value);
                }}
                onBlur={() => handleBlur('notes')}
                inputClassName="bg-slate-50 border-2 border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300 font-medium text-sm leading-relaxed"
              />
            </motion.div>
          </div>
        </div>

        {/* Step 3: Confirm */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-brand-900 mb-4 flex items-center gap-2">
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gold-100 text-gold-800 border border-gold-300 font-extrabold text-sm">
              3
            </div>
            Review Your Booking
          </h3>
          <div className="bg-gold-50/60 rounded-xl p-4 border-2 border-gold-200 mb-6">
            <div className="text-sm text-slate-700">
              <span className="font-bold text-brand-900">
                {formData.pickupLocation || 'Pickup'} → {formData.dropoffLocation || 'Drop-off'}
              </span>
              {formData.pickupDate && (
                <span className="block text-xs text-slate-600 mt-1">
                  {new Date(formData.pickupDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {formData.pickupTime || 'Select time'} • {formData.adults} Passenger{Number(formData.adults) > 1 ? 's' : ''} • {formData.luggage || 0} Luggage Bag{Number(formData.luggage) === 1 ? '' : 's'} • Vehicle: {formData.vehicleType?.toUpperCase() || 'SEDAN'}
                </span>
              )}
              {(formData.notes || formData.specialRequests) && (
                <span className="block text-xs text-slate-700 mt-2 p-2 bg-white/80 rounded-lg border border-gold-200">
                  <strong>Notes:</strong> {formData.notes || formData.specialRequests}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-bold text-lg rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Confirm Booking</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </motion.button>

        {/* WhatsApp Alternative */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600 mb-4">Prefer to book via WhatsApp?</p>
          <button
            type="button"
            onClick={handleWhatsAppFallback}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold rounded-lg transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-300"
          >
            <MessageSquare className="h-5 w-5" />
            Chat on WhatsApp
          </button>
        </div>

        {/* Terms & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.45 }}
          className="text-center mt-8 pt-6 border-t border-slate-200"
        >
          <p className="text-xs text-slate-500">
            By submitting, you agree to our{' '}
            <a href="/terms" className="text-brand-600 hover:text-brand-700 font-semibold underline">
              Terms
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-brand-600 hover:text-brand-700 font-semibold underline">
              Privacy Policy
            </a>
          </p>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default BookingFormLight;