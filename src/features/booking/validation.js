export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateEmail = (email) => {
  if (!email) return null;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return null;
};

export const validatePhone = (phone) => {
  if (!phone) return null;
  const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{4,6}$/;
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length < 9 || cleaned.length > 15) {
    return 'Please enter a valid phone number';
  }
  if (!phoneRegex.test(phone)) {
    return 'Please enter a valid phone number';
  }
  return null;
};

export const validateDateNotPast = (dateString) => {
  if (!dateString) return null;
  const selectedDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) {
    return 'Pickup date cannot be in the past';
  }
  return null;
};

export const validateTime = (time) => {
  if (!time) return null;
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) {
    return 'Please enter a valid time (HH:MM)';
  }
  return null;
};

export const validateNumber = (value, fieldName, min = 0, max = 100) => {
  if (!value && value !== 0) return `${fieldName} is required`;
  const num = Number(value);
  if (isNaN(num)) return `${fieldName} must be a number`;
  if (num < min) return `${fieldName} must be at least ${min}`;
  if (num > max) return `${fieldName} cannot exceed ${max}`;
  return null;
};

export const validateBookingForm = (formData) => {
  const errors = {};

  const pickupError = validateRequired(formData.pickupLocation, 'Pickup Location');
  if (pickupError) errors.pickupLocation = pickupError;

  const dropoffError = validateRequired(formData.dropoffLocation, 'Drop-off Location');
  if (dropoffError) errors.dropoffLocation = dropoffError;

  const dateError = validateRequired(formData.pickupDate, 'Pickup Date');
  if (dateError) errors.pickupDate = dateError;
  else {
    const pastError = validateDateNotPast(formData.pickupDate);
    if (pastError) errors.pickupDate = pastError;
  }

  const timeError = validateRequired(formData.pickupTime, 'Pickup Time');
  if (timeError) errors.pickupTime = timeError;
  else {
    const timeFormatError = validateTime(formData.pickupTime);
    if (timeFormatError) errors.pickupTime = timeFormatError;
  }

  const adultsError = validateNumber(formData.adults, 'Adults', 1, 20);
  if (adultsError) errors.adults = adultsError;

  const vehicleError = validateRequired(formData.vehicleType, 'Vehicle Type');
  if (vehicleError) errors.vehicleType = vehicleError;

  // Optional fields - only validate if provided
  if (formData.contactNumber) {
    const fullNumber = (formData.countryCode || '+94') + formData.contactNumber;
    const contactError = validatePhone(fullNumber);
    if (contactError) errors.contactNumber = contactError;
  }

  if (formData.whatsappNumber) {
    const whatsappError = validatePhone(formData.whatsappNumber);
    if (whatsappError) errors.whatsappNumber = whatsappError;
  }

  if (formData.email) {
    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;
  }

  if (formData.children !== undefined && formData.children !== '') {
    const childrenError = validateNumber(formData.children, 'Children', 0, 20);
    if (childrenError) errors.children = childrenError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const getDefaultFormData = () => ({
  pickupLocation: '',
  dropoffLocation: '',
  waypoint: '',
  pickupDate: '',
  pickupTime: '',
  adults: 1,
  children: 0,
  countryCode: '+94',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  vehicleType: 'sedan',
  specialRequests: '',
});