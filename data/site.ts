// Central website URL configuration.
// Update NEXT_PUBLIC_SITE_URL in Netlify when the final domain is ready.

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nyarumba-outfitters.netlify.app";

export const siteUrl = configuredSiteUrl.replace(/\/+$/, "");
