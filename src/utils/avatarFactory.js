/**
 * Avatar factory utility.
 * Returns an emoji avatar based on the user's role.
 */

/**
 * Returns an emoji avatar for the given role.
 * @param {string} role - The user role ('admin', 'user', etc.).
 * @returns {string} An emoji representing the role.
 */
export function getAvatar(role) {
  switch (role) {
    case 'admin':
      return '👑';
    case 'user':
      return '📚';
    default:
      return '👤';
  }
}
