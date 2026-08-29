export const site = {
  name: "StadiYums",
  tagline: "More Game. Less Lines.",
  url: "https://stadiyums.shop",
  demoUrl: "https://demo.stadiyums.shop/",
  description:
    "In-seat food ordering delivered by your stadium’s own vendors. Built for baseball parks first; sized for smaller venues too.",
} as const;

export const hubspot = {
  portalId: process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? "",
  formId: process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID ?? "",
  meetingsUrl: process.env.NEXT_PUBLIC_HUBSPOT_MEETINGS_URL ?? "",
};

export function hubspotConfigured(): boolean {
  return Boolean(hubspot.portalId && hubspot.formId);
}
