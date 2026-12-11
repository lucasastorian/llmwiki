// Development signs in through Mockatoo's mock Google, a custom OIDC provider
// that `npx -y @mockatoo/mockatoo@0.3.0 supabase init --providers google`
// creates after `supabase start`. Production uses real Google.
export const GOOGLE_PROVIDER =
  process.env.NODE_ENV === "production" ? "google" : "custom:mockatoo-google";
