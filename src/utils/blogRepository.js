import { generateUUID } from './uuid.js';

const STORAGE_KEY = 'blogPosts';

/**
 * Reads all blog posts from localStorage.
 * @returns {Array<Object>} Array of post objects, or [] on error / empty.
 */
export function getAllPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Finds a single post by its id.
 * @param {string} postId - UUID of the post.
 * @returns {Object|null} The post object, or null if not found.
 */
export function getPostById(postId) {
  const posts = getAllPosts();
  return posts.find((p) => p.id === postId) || null;
}

/**
 * Validates title and content fields.
 * @param {{ title?: string, content?: string }} postData
 * @returns {{ valid: boolean, error?: string }}
 */
function validatePostData(postData) {
  if (!postData || typeof postData.title !== 'string' || postData.title.trim().length === 0) {
    return { valid: false, error: 'Title is required.' };
  }
  if (postData.title.length > 100) {
    return { valid: false, error: 'Title must be 100 characters or fewer.' };
  }
  if (!postData.content || typeof postData.content !== 'string' || postData.content.trim().length === 0) {
    return { valid: false, error: 'Content is required.' };
  }
  if (postData.content.length > 5000) {
    return { valid: false, error: 'Content must be 5000 characters or fewer.' };
  }
  return { valid: true };
}

/**
 * Persists the posts array to localStorage.
 * @param {Array<Object>} posts
 * @returns {{ ok: boolean, error?: string }}
 */
function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: 'Failed to save to localStorage: ' + err.message };
  }
}

/**
 * Checks whether the user is the post author or an admin.
 * @param {Object} post
 * @param {Object} userContext
 * @returns {boolean}
 */
function hasOwnership(post, userContext) {
  if (!userContext) {
    return false;
  }
  return post.author === userContext.username || userContext.role === 'admin';
}

/**
 * Creates a new blog post.
 * @param {{ title: string, content: string }} postData
 * @param {{ username: string, role?: string }} userContext
 * @returns {{ success: boolean, post?: Object, error?: string }}
 */
export function createPost(postData, userContext) {
  if (!userContext || !userContext.username) {
    return { success: false, error: 'User context with username is required.' };
  }

  const validation = validatePostData(postData);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const now = new Date().toISOString();
  const post = {
    id: generateUUID(),
    title: postData.title.trim(),
    content: postData.content,
    author: userContext.username,
    createdAt: now,
    updatedAt: now,
  };

  const posts = getAllPosts();
  posts.push(post);

  const saveResult = savePosts(posts);
  if (!saveResult.ok) {
    return { success: false, error: saveResult.error };
  }

  return { success: true, post };
}

/**
 * Updates an existing blog post.
 * @param {string} postId
 * @param {{ title?: string, content?: string }} postData
 * @param {{ username: string, role?: string }} userContext
 * @returns {{ success: boolean, post?: Object, error?: string }}
 */
export function updatePost(postId, postData, userContext) {
  if (!userContext || !userContext.username) {
    return { success: false, error: 'User context with username is required.' };
  }

  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.id === postId);
  if (index === -1) {
    return { success: false, error: 'Post not found.' };
  }

  const existing = posts[index];

  if (!hasOwnership(existing, userContext)) {
    return { success: false, error: 'You do not have permission to update this post.' };
  }

  const merged = {
    title: postData && postData.title !== undefined ? postData.title : existing.title,
    content: postData && postData.content !== undefined ? postData.content : existing.content,
  };

  const validation = validatePostData(merged);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const updatedPost = {
    ...existing,
    title: merged.title.trim(),
    content: merged.content,
    updatedAt: new Date().toISOString(),
  };

  posts[index] = updatedPost;

  const saveResult = savePosts(posts);
  if (!saveResult.ok) {
    return { success: false, error: saveResult.error };
  }

  return { success: true, post: updatedPost };
}

/**
 * Deletes a blog post by id.
 * @param {string} postId
 * @param {{ username: string, role?: string }} userContext
 * @returns {{ success: boolean, error?: string }}
 */
export function deletePost(postId, userContext) {
  if (!userContext || !userContext.username) {
    return { success: false, error: 'User context with username is required.' };
  }

  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.id === postId);
  if (index === -1) {
    return { success: false, error: 'Post not found.' };
  }

  const existing = posts[index];

  if (!hasOwnership(existing, userContext)) {
    return { success: false, error: 'You do not have permission to delete this post.' };
  }

  posts.splice(index, 1);

  const saveResult = savePosts(posts);
  if (!saveResult.ok) {
    return { success: false, error: saveResult.error };
  }

  return { success: true };
}
