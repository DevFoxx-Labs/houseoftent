/**
 * THESE ARE FACTS. The season we take bookings for. Mela start/end dates come ONLY from the
 * Mela administration's official notice; until then they stay null and the page says
 * "dates as notified by the Mela administration". Never copy dates from private websites.
 * `pnpm check:content` checks the format rules.
 */
export type Season = {
  /** Magh Mela year we are booking for. */
  year: number;
  /** ISO yyyy-mm-dd, or null until the official notice. */
  startDate: string | null;
  endDate: string | null;
  /** Title and https link of the official notice the dates come from. */
  sourceNotice: string | null;
  sourceUrl: string | null;
  /** True while we accept enquiries for this season (owner decision). */
  enquiriesOpen: boolean;
};

export const season: Season = {
  year: 2027,
  startDate: null,
  endDate: null,
  sourceNotice: null,
  sourceUrl: null,
  enquiriesOpen: true,
};
