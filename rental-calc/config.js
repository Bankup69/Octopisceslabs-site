// App settings. Fill in the RevenueCat keys and store links before release;
// see docs/MONETIZATION.md.
window.APP_CONFIG = {
  freeSaveLimit: 3,

  // Anonymous usage counts (visits, first calculation, Pro screen opened) sent
  // to Supabase's log_event(). Nothing personal. See stats.js.
  stats: { enabled: true },

  // Accounts (email sign-in) and the app launch list. The publishable key is
  // meant to be public; the database only lets visitors join the list.
  supabase: {
    // Shows "Sign in". Turn on once Supabase has custom SMTP set up: its
    // built-in email only reaches your own team (docs/MONETIZATION.md).
    accountsEnabled: true,
    url: 'https://wyyytsftkxxqkrekvtkx.supabase.co',
    publishableKey: 'sb_publishable_VGlh7a6qxGWBRvCHtolKhQ_wyf9AoZO',
  },

  revenueCat: {
    iosApiKey: 'appl_CYUwYDQeGoFjueZYxPAMQVXGhwL',
    androidApiKey: 'goog_HGocZfIvjzubOXKLoDcZhNfleIP',
    // Web Billing (Stripe) public key, rcb_... Leave empty to keep web
    // checkout off; the paywall then points to the apps.
    webBillingKey: 'rcb_FMxqBrtKwfUrmcYVokGpbeFhENGb',
    // Sandbox key (rcb_sb_...), used only in test mode: open the site with
    // ?billing=test to turn it on in that browser, ?billing=live to turn it
    // off. Test purchases use Stripe test cards; no real money moves.
    webBillingSandboxKey: 'rcb_sb_FRrVGzGBfNYKJsiYLzzAjZxHM',
    entitlement: 'pro',
  },

  // Bot protection for sign-in (Cloudflare Turnstile). Paste the public
  // site key here once captcha is set up in Supabase; leave empty for off.
  captcha: { siteKey: '' },

  // Shown when the store can't be reached. Real prices come from the stores
  // and RevenueCat.
  plans: [
    { id: '$rc_monthly', title: 'Monthly', price: '$4.99', period: 'per month' },
    // Becomes the headline plan once the Founding Member seats are gone.
    { id: '$rc_annual', title: 'Yearly', price: '$29.99', period: 'per year', note: 'Save 50%', featuredWhenNoLifetime: true },
    { id: '$rc_lifetime', title: 'Founding Member', price: '$49.99', period: 'one time', note: 'Best value', founder: true },
  ],

  // Founding Member seats: the introductory lifetime price, capped. The number
  // sold is counted by founder_count() in Supabase from RevenueCat's webhook,
  // never typed in here. Set cap to 0 to drop the seat line entirely.
  //
  // Lifetime is the founders' offer only: once the 50 are sold the tier comes
  // off the paywall for good and only Monthly and Yearly remain (owner
  // decision 2026-12-11). Pro covers everything, Ingot included; there is no
  // separate Ingot charge.
  founder: { cap: 50 },

  // Apple requires both links on the purchase screen. Our terms include
  // Apple's standard license by reference.
  legal: {
    termsUrl: 'https://octopisceslabs.com/rental-calc/terms.html',
    privacyUrl: 'https://octopisceslabs.com/rental-calc/privacy.html',
  },

  storeLinks: {
    ios: '',             // https://apps.apple.com/app/id...
    android: '',         // https://play.google.com/store/apps/details?id=...
  },

  // "Notify me" sign-ups for the iPhone and Android launch.
  launchList: { app: 'rental-calc' },
};
