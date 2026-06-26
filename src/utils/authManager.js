/**
 * Authentication manager utility.
 * Manages login, logout, registration, and session state using userStore and localStorage.
 */

import { getUserByUsername, createUser } from './userStore.js';

const SESSION_KEY = 'session';

/**
 * Logs in a user by verifying credentials and storing a session.
 * @param {string} username - The username.
 * @param {string} password - The plain-text password.
 * @returns {{ success: boolean, user?: { username: string, role: string, avatar: string }, error?: string }}
 */
export function login(username, password) {
  try {
    const user = getUserByUsername(username);

    if (!user) {
      return { success: false, error: 'Invalid username or password' };
    }

    if (user.password !== password) {
      return { success: false, error: 'Invalid username or password' };
    }

    const session = { username: user.username, role: user.role };

    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      return { success: false, error: 'Failed to save session' };
    }

    return {
      success: true,
      user: { username: user.username, role: user.role, avatar: user.avatar },
    };
  } catch {
    return { success: false, error: 'An unexpected error occurred during login' };
  }
}

/**
 * Logs out the current user by removing the session from localStorage.
 */
export function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Silently ignore localStorage errors on logout
  }
}

/**
 * Registers a new user with the 'user' role.
 * @param {string} username - Desired username.
 * @param {string} password - Desired password.
 * @returns {{ success: boolean, user?: Object, error?: string }}
 */
export function register(username, password) {
  try {
    return createUser(username, password, 'user');
  } catch {
    return { success: false, error: 'An unexpected error occurred during registration' };
  }
}

/**
 * Reads the current session from localStorage.
 * @returns {{ username: string, role: string }|null} The session object, or null if not logged in.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    const session = JSON.parse(raw);
    if (session && typeof session.username === 'string' && typeof session.role === 'string') {
      return { username: session.username, role: session.role };
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Checks whether the current session belongs to an admin user.
 * @returns {boolean} True if the current session role is 'admin'.
 */
export function isAdmin() {
  const session = getSession();
  return session !== null && session.role === 'admin';
}
