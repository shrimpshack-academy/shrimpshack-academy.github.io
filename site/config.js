// Public settings only. NEVER put passwords, secret keys or the SETUP_CODE here.
// Leave supabaseUrl and publishableKey empty to run the TRIAL copy (data stays in the browser).
window.APP_CONFIG = {
  supabaseUrl: 'https://jtkhgrznmbiocnhkssjf.supabase.co',
  publishableKey: 'sb_publishable_XauV3jJm_AQU5Z6KYS-oow_fEd2G4da', // public key only, never the secret key
  functionName: 'academy',  // name of the Edge Function
  functionRegion: 'eu-central-1', // run the server next to the database (Frankfurt) - far fewer slow trips
  siteUrl: 'https://shrimpshack-academy.github.io/',  // used in certificate QR codes
  defaultLang: 'en'
};
