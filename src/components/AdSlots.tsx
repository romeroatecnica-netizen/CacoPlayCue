import React from 'react';

interface AdSenseSlotProps {
  slot: 'top' | 'bottom';
  advertisingConsent: boolean;
}

/**
 * Clean Google AdSense container without competing ad networks or empty placeholder boxes.
 * When AdSense Auto/Manual ads are enabled in production, attach data-ad-client and
 * data-ad-slot and invoke `(window.adsbygoogle = window.adsbygoogle || []).push({})`.
 * When advertisingConsent is false, only non-personalized AdSense requests should run.
 */
export const GoogleAdSenseSlot: React.FC<AdSenseSlotProps> = ({
  slot,
  advertisingConsent,
}) => {
  return (
    <div
      className="no-print my-4"
      data-adsense-slot={slot}
      data-consent-personalized={advertisingConsent ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Google AdSense Slot ({slot}) — uncomment with your ca-pub-XXXX and slot ID after approval:
      <ins
        className="adsbygoogle block"
        style={{ display: 'block', minHeight: slot === 'top' ? '90px' : '250px' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot === 'top' ? '0000000001' : '0000000002'}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      */}
    </div>
  );
};
