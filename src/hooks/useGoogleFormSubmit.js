import { useState, useCallback } from 'react';
import { siteConfig } from '../data/siteConfig';

const DEFAULT_GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyq1IZA3ZhmyjTzhs2y8XERIAlAH-f6xucDjXz8LYBnLdPc1_RFrGf6YxTwzkEQLAzFPA/exec';

export const buildWhatsAppMessage = (formData) => {
  const pickupText = formData.pickupLocation || formData.pickup || formData.pickup_location || 'Not specified';
  const dropoffText = formData.dropoffLocation || formData.dropoff || formData.dropoff_location || 'Not specified';

  const lines = [
    '🚗 *New Booking Request - Ceylon Taxi*',
    '',
    `📍 *Pickup:* ${pickupText}`,
    `📍 *Drop-off:* ${dropoffText}`,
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

export const getWhatsAppUrl = (formData) => {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${buildWhatsAppMessage(formData)}`;
};

export const useGoogleFormSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submitBooking = useCallback(async (formData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const pickupVal = String(
      formData.pickupLocation ||
      formData.pickup ||
      formData.pickup_location ||
      formData.from ||
      ''
    ).trim();

    const dropoffVal = String(
      formData.dropoffLocation ||
      formData.dropoff ||
      formData.dropoff_location ||
      formData.to ||
      ''
    ).trim();

    const payloadData = {
      ...formData,
      pickupLocation: pickupVal,
      pickup_location: pickupVal,
      pickup: pickupVal,
      dropoffLocation: dropoffVal,
      dropoff_location: dropoffVal,
      dropoff: dropoffVal,
    };

    try {
      const webAppUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || DEFAULT_GOOGLE_APPS_SCRIPT_URL;
      
      if (!webAppUrl) {
        throw new Error('Google Apps Script URL not configured. Set VITE_GOOGLE_APPS_SCRIPT_URL in .env');
      }

      console.log('Sending to Apps Script:', webAppUrl, payloadData);

      const response = await fetch(webAppUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payloadData),
      });

      console.log('Response status:', response.status);

      let result = { success: true };
      try {
        const text = await response.text();
        console.log('Response text:', text);
        try {
          result = JSON.parse(text);
        } catch (jsonErr) {
          if (response.ok) {
            result = { success: true, message: 'Submitted successfully' };
          } else {
            result = { success: false, error: 'Server returned status ' + response.status };
          }
        }
      } catch (readErr) {
        console.warn('Could not read response body:', readErr);
      }

      if (result.success) {
        setSubmitStatus('success');
        return { 
          success: true, 
          whatsappUrl: `https://wa.me/${siteConfig.contact.whatsapp}?text=${buildWhatsAppMessage(payloadData)}` 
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
        whatsappUrl: `https://wa.me/${siteConfig.contact.whatsapp}?text=${buildWhatsAppMessage(formData)}`,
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