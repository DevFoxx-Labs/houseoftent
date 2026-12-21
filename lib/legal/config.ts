/**
 * Legal facts and commitments used in the notices. Facts come from server-side env vars
 * (see .env.example); until the owner supplies them they render as clearly marked
 * placeholders. NEVER invent these values. Timelines/retention are business decisions
 * proposed here for the owner to confirm (docs/owner-todo.md).
 */
export const PLACEHOLDER_MARK = "to be confirmed";

const env = (name: string, label: string): string => {
  const v = process.env[name]?.trim();
  return v ? v : `[${label} — ${PLACEHOLDER_MARK}]`;
};

export function isPlaceholder(value: string): boolean {
  return value.startsWith("[") && value.includes(PLACEHOLDER_MARK);
}

export function legalVars(): Record<string, string> {
  return {
    orgName: env("SITE_ORG_NAME", "Business name"),
    orgAddress: env("LEGAL_ORG_ADDRESS", "Registered address"),
    contactEmail: env("LEGAL_CONTACT_EMAIL", "Contact email"),
    grievanceName: env("GRIEVANCE_OFFICER_NAME", "Grievance Officer name"),
    grievanceEmail: env("GRIEVANCE_OFFICER_EMAIL", "Grievance Officer email"),
    grievancePhone: env("GRIEVANCE_OFFICER_PHONE", "Grievance Officer phone"),
    hostingProvider: env("LEGAL_HOSTING_PROVIDER", "Hosting provider"),
    hostingRegion: env("LEGAL_HOSTING_REGION", "Server location"),
    jurisdictionCity: env("LEGAL_JURISDICTION_CITY", "City for courts"),
    // Proposed commitments (owner to confirm). DPDP Rules 2025 set an outer limit; ours are shorter.
    ackHours: "48",
    resolveDays: "30",
    logRetentionDays: "90",
    enquiryRetentionMonths: "12",
    bookingRetentionYears: "8",
  };
}

export type LegalVars = ReturnType<typeof legalVars>;
