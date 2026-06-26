/**
 * User store utility.
 * Manages users in localStorage under the 'users' key.
 * Ensures a default admin user exists on first access.
 */

import { generateUUID } from './uuid.js';
import { getAvatar } from './avatarFactory.js';

const STORAGE_KEY = 'users';

/**
 * Reads the users array from localStorage.
 * @returns {Array<Object>} The array of user objects.
 */
function readUsersFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Corrupted or inaccessible localStorage — fall through to default
  }
  return [];
}

/**
 * Writes the users array to localStorage.
 * @param {Array<Object>} users - The array of user objects to persist.
 * @returns {boolean} True if the write succeeded.
 */
function writeUsersToStorage(users) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    return true;
  } catch {
    return false;
  }
}

/**
 * Ensures the default admin user exists in the store.
 * Called internally before every public read/write operation.
 * @param {Array<Object>} users - The current users array.
 * @returns {Array<Object>} The users array, with the admin user guaranteed present.
 */
function ensureDefaultAdmin(users) {
  const adminExists = users.some((u) => u.username === 'admin');
  if (!adminExists) {
    const adminUser = {
      id: generateUUID(),
      username: 'admin',
      password: 'admin',
      role: 'admin',
      avatar: getAvatar('admin'),
    };
    users.push(adminUser);
    writeUsersToStorage(users);
  }
  return users;
}

/**
 * Validates a username string.
 * Must be 3-20 characters, alphanumeric only.
 * @param {string} username
 * @returns {string|null} An error message, or null if valid.
 */
function validateUsername(username) {
  if (typeof username !== 'string' || username.length < 3 || username.length > 20) {
    return 'Username must be between 3 and 20 characters';
  }
  if (!/^[a-zA-Z0-9]+$/.test(username)) {
    return 'Username must contain only alphanumeric characters';
  }
  return null;
}

/**
 * Validates a password string.
 * Must be 4-32 characters.
 * @param {string} password
 * @returns {string|null} An error message, or null if valid.
 */
function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 4 || password.length > 32) {
    return 'Password must be between 4 and 32 characters';
  }
  return null;
}

/**
 * Returns all users from the store.
 * Ensures the default admin exists on first call.
 * @returns {Array<Object>} The array of user objects.
 */
export function getUsers() {
  const users = readUsersFromStorage();
  return ensureDefaultAdmin(users);
}

/**
 * Finds a user by username.
 * @param {string} username - The username to look up.
 * @returns {Object|null} The user object, or null if not found.
 */
export function getUserByUsername(username) {
  const users = getUsers();
  return users.find((u) => u.username === username) || null;
}

/**
 * Creates a new user.
 * @param {string} username - Desired username (3-20 alphanumeric chars).
 * @param {string} password - Desired password (4-32 chars).
 * @param {string} role - User role (e.g. 'user', 'admin').
 * @returns {{ success: boolean, user?: Object, error?: string }}
 */
export function createUser(username, password, role) {
  const usernameError = validateUsername(username);
  if (usernameError) {
    return { success: false, error: usernameError };
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return { success: false, error: passwordError };
  }

  const users = getUsers();

  const exists = users.some((u) => u.username === username);
  if (exists) {
    return { success: false, error: 'Username already exists' };
  }

  const newUser = {
    id: generateUUID(),
    username,
    password,
    role,
    avatar: getAvatar(role),
  };

  users.push(newUser);

  if (!writeUsersToStorage(users)) {
    return { success: false, error: 'Failed to save user to storage' };
  }

  return { success: true, user: { ...newUser, password: undefined } };
}

/**
 * Deletes a user by username.
 * Cannot delete the 'admin' user or the currently logged-in user.
 * @param {string} username - The username to delete.
 * @param {{ username: string, role: string }|null} currentSession - The current session object.
 * @returns {{ success: boolean, error?: string }}
 */
export function deleteUser(username, currentSession) {
  if (username === 'admin') {
    return { success: false, error: 'Cannot delete the admin user' };
  }

  if (currentSession && currentSession.username === username) {
    return { success: false, error: 'Cannot delete the currently logged-in user' };
  }

  const users = getUsers();
  const index = users.findIndex((u) => u.username === username);

  if (index === -1) {
    return { success: false, error: 'User not found' };
  }

  users.splice(index, 1);

  if (!writeUsersToStorage(users)) {
    return { success: false, error: 'Failed to remove user from storage' };
  }

  return { success: true };
}
