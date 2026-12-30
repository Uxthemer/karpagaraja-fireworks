import { asset } from '../lib/asset';
// Site-wide settings. Replace the TODO placeholders with real details when supplied.
export const SITE = {
  name: 'Karpagaraja Fireworks',
  brand: 'Winner',
  location: 'Elayirampannai',
  tagline: 'Winner brand fireworks from Elayirampannai — for Diwali, weddings and every celebration.',
  // TODO: replace with real contact details (not yet supplied — do not invent).
  phone: '', // TODO: real phone number (not yet supplied)
  whatsapp: '', // TODO: real WhatsApp number (not yet supplied)
  address: 'Karpagaraja Fireworks, Elayirampannai', // TODO: full address + PIN
  email: '', // TODO: real email address (not yet supplied)
  // Contact-form mail trigger (free, no API key): FormSubmit AJAX endpoint.
  // Set contactEmail to the real recipient inbox to enable sending; until then
  // the form falls back to copy-to-clipboard. NOTE: the FIRST submission to a
  // new address makes FormSubmit send an activation email to that inbox —
  // click "Activate Form" in it once, after which enquiries arrive by email.
  contactEmail: 'uxthemer@gmail.com', // recipient email for enquiries (configurable)
  logo: asset('/brand/winner-logo.png'),
  trademark: asset('/brand/winner-trademark.png'),
  aboutPoster: asset('/brand/jagajalan-2027.jpg'),
  celebrationPoster: asset('/brand/happy-diwali.jpg'),
};
