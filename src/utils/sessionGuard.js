/**
 * Session guard utilities for route protection.
 * Uses React.createElement (no JSX) since this is a plain .js file.
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Protected route wrapper.
 * Redirects unauthenticated users to '/login'.
 * @param {Object} props
 * @param {React.ReactNode} props.children - The child elements to render when authenticated.
 * @param {{ username: string, role: string }|null} props.session - The current session object.
 * @returns {React.ReactElement} The children or a Navigate redirect.
 */
export function ProtectedRoute({ children, session }) {
  if (!session) {
    return React.createElement(Navigate, { to: '/login', replace: true });
  }
  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  session: PropTypes.shape({
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }),
};

ProtectedRoute.defaultProps = {
  session: null,
};

/**
 * Admin route wrapper.
 * Redirects unauthenticated users to '/login' and non-admin users to '/'.
 * @param {Object} props
 * @param {React.ReactNode} props.children - The child elements to render when admin.
 * @param {{ username: string, role: string }|null} props.session - The current session object.
 * @returns {React.ReactElement} The children or a Navigate redirect.
 */
export function AdminRoute({ children, session }) {
  if (!session) {
    return React.createElement(Navigate, { to: '/login', replace: true });
  }
  if (session.role !== 'admin') {
    return React.createElement(Navigate, { to: '/', replace: true });
  }
  return children;
}

AdminRoute.propTypes = {
  children: PropTypes.node.isRequired,
  session: PropTypes.shape({
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }),
};

AdminRoute.defaultProps = {
  session: null,
};
