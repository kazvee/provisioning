
import React, { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import './styles.css';

export default function Root({ children }) {
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const consentStatus = posthog.get_explicit_consent_status();

    setBannerOpen(consentStatus === 'pending');
  }, []);

  const handleConsent = (accepted) => {
    if (accepted) {
      posthog.opt_in_capturing({
        captureEventName: false,
      });
    } else {
      posthog.opt_out_capturing();
    }

    setBannerOpen(false);
  };

  return (
    <>
      {children}

      {bannerOpen && (
        <div
          className="cookie-banner"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-banner-title"
        >
          <div className="cookie-banner__content">
            <div className="cookie-banner__text">
              <h2 id="cookie-banner-title">
                Your privacy matters
              </h2>

              <p>
                We use privacy-friendly analytics to understand how
                visitors use Provisioning and improve the experience.
                Analytics are cookieless by default. You can optionally
                allow additional tracking.
              </p>

              <a href="/docs/privacy">
                Read our Privacy Policy
              </a>
            </div>

            <div className="cookie-banner__actions">
              <button
                type="button"
                className="cookie-banner__button cookie-banner__button--secondary"
                onClick={() => handleConsent(false)}
              >
                Reject optional analytics
              </button>

              <button
                type="button"
                className="cookie-banner__button cookie-banner__button--primary"
                onClick={() => handleConsent(true)}
              >
                Accept optional analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
