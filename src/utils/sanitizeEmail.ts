/**
 * Helper utility to sanitize email addresses before UI rendering.
 * Ensures private addresses like nsekewangjeanchristophe@gmail.com are never displayed in any interface.
 */
export const HIDDEN_EMAILS = [
  'nsekewangjeanchristophe@gmail.com',
  'nsekewangjeanchristophe'
];

export const PUBLIC_SUPERADMIN_EMAIL = 'admin@certified.app';

export function sanitizeEmailForDisplay(email?: string | null): string {
  if (!email) return '';
  const lower = email.trim().toLowerCase();
  
  if (HIDDEN_EMAILS.some(h => lower.includes(h.toLowerCase()))) {
    return PUBLIC_SUPERADMIN_EMAIL;
  }
  return email;
}
