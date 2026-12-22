// The product's name. Every page, the share image and the structured data read it
// from here, so renaming the app is a change to this one line.
export const BRAND_NAME = 'Lookeo';

// Same words as the App Store subtitle.
export const TAGLINE = 'Style, try on & shop your look';

export const SITE_TITLE = `${BRAND_NAME} — ${TAGLINE}`;
export const SITE_DESCRIPTION = `Level up your style with ${BRAND_NAME}. Its stylist builds whole looks from real pieces you can buy in your country and budget, from a few words, three quick questions or a look you love. Then try them on a photo of you. For Android, and iPhone soon.`;

// The App Store listing. Until APP_RELEASED is true, the site shows "Coming soon
// to the App Store" instead of the badge, and leaves out Safari's app banner.
export const APP_STORE_ID = '6833256271';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const APP_RELEASED = false;

// The Google Play listing, live since 2026-12-22.
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.lookeo';

// The platforms line under the download buttons, the FAQ and the press facts follow
// APP_RELEASED, so turning it on updates them all.
export const PLATFORMS_NOTE = APP_RELEASED ? 'For iPhone and Android.' : 'For Android, and iPhone soon.';

// The social profiles, linked from the footer.
export const INSTAGRAM_URL = 'https://www.instagram.com/lookeo.app/';
export const TIKTOK_URL = 'https://www.tiktok.com/@lookeo.app';

// The privacy policy shows a placeholder while any of these are empty.
export const CONTACT_EMAIL = 'hello@lookeo.app';
// No company yet: the person who runs Lookeo, by their full legal name.
export const COMPANY_NAME = '';
export const COMPANY_ADDRESS = 'Barcelona, Spain';
// The country whose law governs the terms of use, as in "Spain".
export const GOVERNING_COUNTRY = 'Spain';

// Where Lookeo is made, as the About and Press pages say it.
export const CITY = 'Barcelona';
