import { useState, useCallback } from 'react';
import { trackEvent } from '../utils/analytics';
import { siteConfig } from '../data/siteConfig';

const DEFAULT_GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyq1IZA3ZhmyjTzhs2y8XERIAlAH-f6xucDjXz8LYBnLdPc1_RFrGf6YxTwzkEQLAzFPA/exec';

export const buildWhatsAppMessage = (formData) => {
  const lines = [
    '🚗 *New Booking Request - Aviora Ceylon*',
    '',
    `📍 *Pickup:* ${formData.pickupLocation}`,
    `📍 *Drop-off:* ${formData.dropoffLocation}`,
  ];

  if (formData.waypoint) {
    lines.push(`📍 *Waypoint:* ${formData.waypoint}`);
  }

  const luggageStr = formData.luggage !== undefined && formData.luggage !== '' && formData.luggage !== null
    ? (Number(formData.luggage) === 0 ? 'Hand luggage only (0 bags)' : `${formData.luggage} Bag${Number(formData.luggage) > 1 ? 's' : ''}`)
    : 'Standard luggage';

  lines.push(
    '',
    `📅 *Date:* ${formData.pickupDate}`,
    `🕐 *Time:* ${formData.pickupTime}`,
    `👥 *Passengers:* ${formData.adults} Adult${formData.adults > 1 ? 's' : ''}${formData.children > 0 ? `, ${formData.children} Child${formData.children > 1 ? 'ren' : ''}` : ''}`,
    `🧳 *Luggage:* ${luggageStr}`,
    `🚙 *Vehicle:* ${formData.vehicleType}`,
    '',
    `📱 *Phone/WhatsApp:* ${formData.whatsappNumber || formData.contactNumber || 'Not provided'}`,
    ...(formData.email ? [`📧 *Email:* ${formData.email}`] : []),
  );

  const notesText = formData.specialRequests || formData.notes;
  if (notesText && notesText.trim()) {
    lines.push('', `📝 *Notes / Special Requests:* ${notesText.trim()}`);
  }

  lines.push('', 'Please confirm availability and pricing. Thank you!');

  return encodeURIComponent(lines.join('\n'));
};

export const buildBookingWhatsAppUrl = (formData) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${buildWhatsAppMessage(formData)}`;

export const useGoogleFormSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submitBooking = useCallback(async (formData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const webAppUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || DEFAULT_GOOGLE_APPS_SCRIPT_URL;
      
      if (!webAppUrl) {
        throw new Error('Google Apps Script URL not configured. Set VITE_GOOGLE_APPS_SCRIPT_URL in .env');
      }


      const response = await fetch(webAppUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(formData),
      });


      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent('generate_lead', { method: 'booking_form', vehicle_type: formData.vehicleType });
        setSubmitStatus('success');
        return { 
          success: true, 
          whatsappUrl: buildBookingWhatsAppUrl(formData)
        };
      } else {
        throw new Error(result.error || 'Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setErrorMessage('Unable to submit form. Please use WhatsApp to complete your booking.');
      return {
        success: false,
        whatsappUrl: buildBookingWhatsAppUrl(formData),
        error: error.message,
      };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const resetStatus = useCallback(() => {
    setSubmitStatus('idle');
    setErrorMessage('');
  }, []);

  return {
    submitBooking,
    isSubmitting,
    submitStatus,
    errorMessage,
    resetStatus,
    buildWhatsAppMessage,
  };
};

export default useGoogleFormSubmit;