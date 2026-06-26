/**
 * UUID generation utility.
 * Uses crypto.randomUUID() when available, with a manual UUID v4 fallback.
 */

/**
 * Generates a UUID v4 string.
 * @returns {string} A UUID v4 string (e.g. "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx").
 */
export function generateUUID() {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  // Manual UUID v4 fallback
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
