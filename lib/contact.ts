export const WHATSAPP_NUMBER = '+966535104536'; // Replace with your real phone number

// Default pre-written message for direct booking inquiries
export const DEFAULT_BOOKING_MESSAGE = 
  "Hello Lumina Homestays! 🌸 I would like to inquire about booking availability for a stay. Could you please share details on pricing and dates?";

export const SOCIALS = {
  instagram: 'https://instagram.com/luminahomestays',
  facebook: 'https://facebook.com/luminahomestays',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_BOOKING_MESSAGE)}`,
};

/**
 * Builds a dynamic WhatsApp URL with custom pre-filled message text
 */
export function buildWhatsAppUrl(message: string = DEFAULT_BOOKING_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}