// src/services/amplitude.js
import * as amplitude from '@amplitude/analytics-browser';

const AMPLITUDE_API_KEY = '<YOUR_API_KEY>'; // replace with your key

// Initialize Amplitude
export const initAmplitude = () => {
  amplitude.init(AMPLITUDE_API_KEY, null, {
    defaultTracking: {
      pageViews: true,
      sessions: true,
      formInteractions: false,
      fileDownloads: false,
    },
    logLevel: 'WARN', // optional, reduce console noise
  });
};

// Optional: function to track custom events
export const trackEvent = (eventName, eventData = {}) => {
  amplitude.track(eventName, eventData);
};
