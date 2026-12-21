/**
 * Booking-enquiry contact (Call / WhatsApp). Read from server env; anything that is not an
 * Indian number in the exact form +91XXXXXXXXXX is ignored, so a typo can never produce a
 * broken or foreign link. While unset, the buttons are hidden and the page says enquiries
 * open soon (no dead buttons). No imports, so scripts can test it.
 */
export type Env = Record<string, string | undefined>;

const INDIAN_MOBILE = /^\+91[6-9]\d{9}$/;

export type EnquiryContact = {
  phone: string | null;
  whatsapp: string | null;
  hours: string | null;
};

export function enquiryContact(env: Env = process.env): EnquiryContact {
  const clean = (v: string | undefined) => {
    const s = (v ?? "").replace(/[\s-]/g, "");
    return INDIAN_MOBILE.test(s) ? s : null;
  };
  const hours = (env.ENQUIRY_HOURS ?? "").trim();
  return {
    phone: clean(env.ENQUIRY_PHONE),
    whatsapp: clean(env.ENQUIRY_WHATSAPP),
    hours: hours && hours.length <= 80 && !/[<>]/.test(hours) ? hours : null,
  };
}

/** tel: link for a validated number. */
export function telHref(phone: string): string {
  return `tel:${phone}`;
}

/**
 * wa.me link with a prefilled first message. The message names the stay only; it never
 * carries personal data. The visitor sees and edits it in WhatsApp before sending.
 */
export function whatsappHref(whatsapp: string, message: string): string {
  return `https://wa.me/${whatsapp.slice(1)}?text=${encodeURIComponent(message.slice(0, 300))}`;
}

/** "+91 98765 43210" for display. */
export function formatIndianNumber(phone: string): string {
  const d = phone.slice(3);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
}
