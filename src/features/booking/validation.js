export const validateRequired = (value, fieldName) => {
  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateEmail = (email) => {
  if (!email) return null;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(String(email).trim())) {
    return 'Please enter a valid email address';
  }
  return null;
};

export const validatePhone = (phone) => {
  if (!phone) return null;
  const trimmed = String(phone).trim();
  // Allow international and local formats with +, spaces, dashes, dots, brackets
  const allowedChars = /^[+]?[\d\s().-]{7,25}$/;
  if (!allowedChars.test(trimmed)) {
    return 'Please enter a valid phone number';
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return 'Please enter a valid phone number';
  }
  return null;
};

export const normalizePhoneNumber = (number, countryCode = '+94') => {
  if (!number) return '';
  const trimmed = String(number).trim();
  if (trimmed.startsWith('+')) return trimmed;
  if (trimmed.startsWith('00')) return `+${trimmed.slice(2)}`;

  const cleanCode = countryCode.startsWith('+') ? countryCode : `+${countryCode}`;
  const codeDigits = cleanCode.replace(/\D/g, '');
  const digitsOnly = trimmed.replace(/\D/g, '');

  if (digitsOnly.startsWith(codeDigits)) {
    return `+${digitsOnly}`;
  }

  const localNumber = trimmed.startsWith('0') ? trimmed.slice(1) : trimmed;
  return `${cleanCode} ${localNumber}`;
};

export const validateDateNotPast = (dateString) => {
  if (!dateString) return null;
  // Parse YYYY-MM-DD components directly to avoid UTC vs local timezone mismatches
  const parts = String(dateString).trim().split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const selectedDate = new Date(year, month, day, 0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate.getTime() < today.getTime()) {
      return 'Pickup date cannot be in the past';
    }
  }
  return null;
};

export const validateTime = (time) => {
  if (!time) return null;
  const trimmed = String(time).trim();
  // Support HH:MM, HH:MM:SS, and 12-hour AM/PM formats
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?(\s?[APap][Mm])?$/;
  if (!timeRegex.test(trimmed)) {
    return 'Please enter a valid time (HH:MM)';
  }
  return null;
};

export const validateNumber = (value, fieldName, min = 0, max = 100) => {
  if (value === undefined || value === null || value === '') return `${fieldName} is required`;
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
  if (dateError) {
    errors.pickupDate = dateError;
  } else {
    const pastError = validateDateNotPast(formData.pickupDate);
    if (pastError) errors.pickupDate = pastError;
  }

  const timeError = validateRequired(formData.pickupTime, 'Pickup Time');
  if (timeError) {
    errors.pickupTime = timeError;
  } else {
    const timeFormatError = validateTime(formData.pickupTime);
    if (timeFormatError) errors.pickupTime = timeFormatError;
  }

  const adultsError = validateNumber(formData.adults, 'Passengers', 1, 20);
  if (adultsError) errors.adults = adultsError;

  const vehicleError = validateRequired(formData.vehicleType, 'Vehicle Type');
  if (vehicleError) errors.vehicleType = vehicleError;

  // Contact number
  if (formData.contactNumber && String(formData.contactNumber).trim()) {
    const normalized = normalizePhoneNumber(formData.contactNumber, formData.countryCode || '+94');
    const contactError = validatePhone(normalized);
    if (contactError) errors.contactNumber = contactError;
  }

  // WhatsApp number (if present in form)
  if (formData.whatsappNumber && String(formData.whatsappNumber).trim()) {
    const normalizedWA = normalizePhoneNumber(formData.whatsappNumber, '+94');
    const whatsappError = validatePhone(normalizedWA);
    if (whatsappError) errors.whatsappNumber = whatsappError;
  }

  // Email (if present in form)
  if (formData.email && String(formData.email).trim()) {
    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;
  }

  if (formData.children !== undefined && formData.children !== '' && formData.children !== null) {
    const childrenError = validateNumber(formData.children, 'Children', 0, 20);
    if (childrenError) errors.children = childrenError;
  }

  if (formData.luggage !== undefined && formData.luggage !== '' && formData.luggage !== null) {
    const luggageError = validateNumber(formData.luggage, 'Luggage', 0, 50);
    if (luggageError) errors.luggage = luggageError;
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
  luggage: '2',
  countryCode: '+94',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  vehicleType: 'sedan',
  specialRequests: '',
  notes: '',
});

export const luggageOptions = [
  { value: '0', label: '0 Bags (Hand luggage only)' },
  { value: '1', label: '1 Luggage Bag / Suitcase' },
  { value: '2', label: '2 Luggage Bags / Suitcases' },
  { value: '3', label: '3 Luggage Bags / Suitcases' },
  { value: '4', label: '4 Luggage Bags / Suitcases' },
  { value: '5', label: '5 Luggage Bags / Suitcases' },
  { value: '6', label: '6+ Luggage Bags (Van)' },
];

export const countryCodeOptions = [
  { value: '+94', label: '+94 (SL)' },
  { value: '+1', label: '+1 (US/CA)' },
  { value: '+44', label: '+44 (UK)' },
  { value: '+61', label: '+61 (AU)' },
  { value: '+49', label: '+49 (DE)' },
  { value: '+33', label: '+33 (FR)' },
  { value: '+91', label: '+91 (IN)' },
  { value: '+7', label: '+7 (RU)' },
  { value: '+86', label: '+86 (CN)' },
  { value: '+81', label: '+81 (JP)' },
  { value: '+971', label: '+971 (UAE)' },
  { value: '+966', label: '+966 (KSA)' },
  { value: '+974', label: '+974 (QA)' },
  { value: '+65', label: '+65 (SG)' },
  { value: '+60', label: '+60 (MY)' },
  { value: '+31', label: '+31 (NL)' },
  { value: '+39', label: '+39 (IT)' },
  { value: '+41', label: '+41 (CH)' },
  { value: '+34', label: '+34 (ES)' },
  { value: '+46', label: '+46 (SE)' },
  { value: '+47', label: '+47 (NO)' },
  { value: '+45', label: '+45 (DK)' },
  { value: '+358', label: '+358 (FI)' },
  { value: '+43', label: '+43 (AT)' },
  { value: '+32', label: '+32 (BE)' },
  { value: '+48', label: '+48 (PL)' },
  { value: '+420', label: '+420 (CZ)' },
  { value: '+353', label: '+353 (IE)' },
  { value: '+351', label: '+351 (PT)' },
  { value: '+64', label: '+64 (NZ)' },
  { value: '+82', label: '+82 (KR)' },
  { value: '+968', label: '+968 (OM)' },
  { value: '+965', label: '+965 (KW)' },
  { value: '+973', label: '+973 (BH)' },
  { value: '+27', label: '+27 (ZA)' },
  { value: '+62', label: '+62 (ID)' },
  { value: '+66', label: '+66 (TH)' },
  { value: '+84', label: '+84 (VN)' },
  { value: '+63', label: '+63 (PH)' },
  { value: '+880', label: '+880 (BD)' },
  { value: '+977', label: '+977 (NP)' },
  { value: '+960', label: '+960 (MV)' },
];