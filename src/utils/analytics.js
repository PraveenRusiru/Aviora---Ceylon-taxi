export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window === 'undefined') return;

  if (window.gtag) {
    window.gtag('event', eventName, parameters);
  }

  if (window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...parameters,
    });
  }

  console.log('[Analytics]', eventName, parameters);
};

export const trackPageView = (path, title) => {
  trackEvent('page_view', {
    page_path: path,
    page_title: title,
  });
};

export const trackBookingStart = (vehicleType) => {
  trackEvent('booking_start', {
    vehicle_type: vehicleType,
  });
};

export const trackBookingSubmit = (formData, success) => {
  trackEvent('booking_submit', {
    vehicle_type: formData.vehicleType,
    pickup_location: formData.pickupLocation,
    dropoff_location: formData.dropoffLocation,
    success,
  });
};

export const trackWhatsAppClick = (context, bookingData = null) => {
  trackEvent('whatsapp_click', {
    context,
    ...(bookingData && {
      vehicle_type: bookingData.vehicleType,
      pickup_location: bookingData.pickupLocation,
    }),
  });
};

export const trackServiceView = (serviceSlug) => {
  trackEvent('service_view', {
    service_slug: serviceSlug,
  });
};

export const trackPackageView = (packageSlug) => {
  trackEvent('package_view', {
    package_slug: packageSlug,
  });
};

export const trackActivityView = (activitySlug) => {
  trackEvent('activity_view', {
    activity_slug: activitySlug,
  });
};

export const trackCTAClick = (ctaName, location) => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    location,
  });
};

export const trackFormError = (field, errorType) => {
  trackEvent('form_error', {
    field,
    error_type: errorType,
  });
};

export const initializeAnalytics = (measurementId) => {
  if (typeof window === 'undefined' || !measurementId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_path: window.location.pathname,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
};