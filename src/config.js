// Reads the editable content file at /public/site.config.js (window.SITE_CONFIG).
export const cfg = window.SITE_CONFIG;
export const photo = (n) => cfg.photos[n];
