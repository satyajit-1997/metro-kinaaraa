export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'enquire_click'
  | 'whatsapp_click'
  | 'phone_call'
  | 'brochure_download'
  | 'floorplan_download'
  | 'site_visit_submit'
  | 'configuration_click'
  | 'gallery_open'
  | 'gallery_image_view'
  | 'location_click'
  | 'season_change'
  | 'amenity_category_change'
  | 'faq_expand'
  | 'faq_category_filter'
  | 'faq_enquire_click'
  | 'launch_offer_claim_click'
  | 'quick_callback_submit';

export function trackEvent(event: AnalyticsEvent, details?: Record<string, unknown>) {
  if (typeof window !== 'undefined') {
    console.log(`[MetroKinara Analytics] Event: ${event}`, details || {});
    // Dispatch custom DOM event for potential listeners
    window.dispatchEvent(new CustomEvent('metro_kinara_analytics', {
      detail: { event, details, timestamp: new Date().toISOString() }
    }));
  }
}
