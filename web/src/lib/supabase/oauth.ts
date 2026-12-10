// Development signs in through Mockatoo's mock Google, a custom OIDC provider
// created by supabase/create-mockatoo-provider.sh. Production uses real Google.
export const GOOGLE_PROVIDER =
  process.env.NODE_ENV === "production" ? "google" : "custom:mockatoo-google";
