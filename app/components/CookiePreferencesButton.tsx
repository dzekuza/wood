/**
 * Reopens Shopify's privacy preferences so consent can be changed or withdrawn,
 * including by visitors who are no longer shown the banner. The `privacyBanner`
 * global is loaded by `Analytics.Provider` (`withPrivacyBanner`).
 */
export function CookiePreferencesButton() {
  return (
    <button type="button" onClick={() => window.privacyBanner?.showPreferences()}>
      Cookie preferences
    </button>
  );
}
