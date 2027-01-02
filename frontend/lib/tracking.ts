// Ad-platform conversion helpers. Every call is a no-op when the matching tag
// isn't installed, so callers don't need to guard on configuration.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export interface TrackingConfig {
  /** `AW-XXXXXXXXXX/AbCdEf…` — the Google Ads send_to target for a conversion. */
  adsSendTo?: string;
  /** Meta Pixel ID; when present a standard `Lead` event is fired. */
  metaPixelId?: string;
}

/** Reports a submitted inquiry to Google Ads and Meta, when configured. */
export function trackInquiryConversion({ adsSendTo, metaPixelId }: TrackingConfig): void {
  if (typeof window === 'undefined') return;

  if (adsSendTo) {
    window.gtag?.('event', 'conversion', { send_to: adsSendTo });
  }

  if (metaPixelId) {
    window.fbq?.('track', 'Lead', { content_name: 'Project Inquiry' });
  }
}
