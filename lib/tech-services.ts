/** The services people can ask about on /tech. Keys match the check on tech_enquiries.service. */
export const TECH_SERVICES = {
  website: "A website",
  booking: "Course Booking Engine",
  merch: "Merch Store",
  several: "More than one of these",
} as const;

export type TechService = keyof typeof TECH_SERVICES;

export const isTechService = (v: unknown): v is TechService => typeof v === "string" && Object.hasOwn(TECH_SERVICES, v);
