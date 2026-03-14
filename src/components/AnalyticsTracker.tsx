import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ReactGA from "react-ga4";

export function useGoogleAnalytics() {
  const location = useLocation();

  useEffect(() => {
    // Attempt to load settings from local storage
    const savedSettings = localStorage.getItem("admin_settings");
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        if (settings.analyticsId && settings.analyticsId.startsWith("G-")) {
          // Initialize GA4 only if we have a valid ID and it's not already initialized
          ReactGA.initialize(settings.analyticsId);
        }
      } catch (e) {
        console.error("Failed to load analytics ID from settings", e);
      }
    }
  }, []); // Run once on mount

  useEffect(() => {
    // Only send pageviews if ReactGA is initialized
    if (ReactGA.isInitialized) {
      ReactGA.send({ hitType: "pageview", page: location.pathname + location.search });
    }
  }, [location]);
}

export function AnalyticsTracker() {
  useGoogleAnalytics();
  return null;
}
