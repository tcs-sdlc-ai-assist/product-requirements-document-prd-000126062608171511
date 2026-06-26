import { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { getUsers, createUser, deleteUser } from '../utils/userStore.js';
import { getAvatar } from '../utils/avatarFactory.js';
import { Card } from '../components/shared/Card.jsx';
import { Button } from '../components/shared/Button.jsx';
import { FormField } from '../components/shared/FormField.jsx';
import { Modal } from '../components/shared/Modal.jsx';
import { StatusBadge } from '../components/shared/StatusBadge.jsx';
import { Alert } from '../components/shared/Alert.jsx';
import { EmptyState } from '../components/shared/EmptyState.jsx';

const roleOptions = [
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
];

/**
 * Maps a user role to a StatusBadge status variant.
 * @param {string} role - The user role.
 * @returns {string} StatusBadge status key.
 */
function roleToBadgeStatus(role) {
  if (role === 'admin') return 'info';
  return 'neutral';
}

function UserManagement({ session }) {
  const [users, setUsers] = useState([]);
  const [formUsername, setFormUsername] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formRole, setFormRole] = useState('user');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const refreshUsers = useCallback(() => {
    try {
      const allUsers = getUsers();
      setUsers(Array.isArray(allUsers) ? allUsers : []);
    } catch {
      setUsers([]);
    }
  }, []);

  useEffect(() => {
    refreshUsers();
  }, [refreshUsers]);

  const handleCreateUser = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!formUsername.trim()) {
      setFormError('Username is required.');
      return;
    }
    if (!formPassword.trim()) {
      setFormError('Password is required.');
      return;
    }

    try {
      const result = createUser(formUsername.trim(), formPassword, formRole);
      if (result.success) {
        setFormUsername('');
        setFormPassword('');
        setFormRole('user');
        setFormSuccess(`User "${formUsername.trim()}" created successfully.`);
        refreshUsers();
      } else {
        setFormError(result.error || 'Failed to create user.');
      }
    } catch (err) {
      setFormError(err.message || 'An unexpected error occurred.');
    }
  };

  const openDeleteModal = (username) => {
    setDeleteTarget(username);
    setDeleteError('');
  };

  const closeDeleteModal = () => {
    setDeleteTarget(null);
    setDeleteError('');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    try {
      const result = deleteUser(deleteTarget, session);
      if (result.success) {
        closeDeleteModal();
        refreshUsers();
      } else {
        setDeleteError(result.error || 'Failed to delete user.');
      }
    } catch (err) {
      setDeleteError(err.message || 'An unexpected error occurred.');
    }
  };

  /**
   * Determines whether a user row can be deleted.
   * @param {Object} user - The user object.
   * @returns {boolean}
   */
  const canDelete = (user) => {
    if (user.username === 'admin') return false;
    if (session && user.username === session.username) return false;
    return true;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          User Management
        </h1>
        <p className="mt-1 text-foreground-muted">
          Manage platform users and roles.
        </p>
      </div>

      {/* Create User Form */}
      <section aria-label="Create new user">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Create User
          </h2>

          {formError && (
            <div className="mb-4">
              <Alert
                variant="error"
                message={formError}
                dismissible
                onDismiss={() => setFormError('')}
              />
            </div>
          )}

          {formSuccess && (
            <div className="mb-4">
              <Alert
                variant="success"
                message={formSuccess}
                dismissible
                onDismiss={() => setFormSuccess('')}
              />
            </div>
          )}

          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <FormField
                label="Username"
                name="newUsername"
                value={formUsername}
                onChange={(e) => setFormUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
              <FormField
                label="Password"
                name="newPassword"
                type="password"
                value={formPassword}
                onChange={(e) => setFormPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
              <FormField
                label="Role"
                name="newRole"
                as="select"
                value={formRole}
                onChange={(e) => setFormRole(e.target.value)}
                options={roleOptions}
                required
              />
            </div>
            <div>
              <Button type="submit" variant="primary" size="md">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                Create User
              </Button>
            </div>
          </form>
        </Card>
      </section>

      {/* User List */}
      <section aria-label="User list">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            All Users
            <span className="ml-2 text-sm font-normal text-foreground-muted">
              ({users.length})
            </span>
          </h2>

          {users.length === 0 ? (
            <EmptyState
              icon={
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              }
              title="No users found"
              message="Create a user to get started."
            />
          ) : (
            <div className="overflow-x-auto -mx-6">
              <table className="w-full min-w-[540px]">
                <thead>
                  <tr className="border-b border-border/50">
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                      User
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                      Role
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {users.map((user) => (
                    <tr
                      key={user.username}
                      className="group hover:bg-surface-raised/40 transition-colors duration-fast"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex items-center justify-center h-9 w-9 rounded-full bg-gradient-to-br from-primary-600/20 to-secondary-500/20 text-lg"
                            aria-hidden="true"
                          >
                            {getAvatar(user.role)}
                          </span>
                          <span className="text-sm font-medium text-foreground">
                            {user.username}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={roleToBadgeStatus(user.role)} size="sm">
                          {user.role}
                        </StatusBadge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {canDelete(user) ? (
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => openDeleteModal(user.username)}
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                            </svg>
                            Delete
                          </Button>
                        ) : (
                          <span className="text-xs text-foreground-muted italic">
                            Protected
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </section>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={closeDeleteModal}
        title="Confirm Deletion"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-foreground">
            Are you sure you want to delete user{' '}
            <span className="font-semibold text-error">{deleteTarget}</span>?
            This action cannot be undone.
          </p>

          {deleteError && (
            <Alert variant="error" message={deleteError} />
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" size="md" onClick={closeDeleteModal}>
              Cancel
            </Button>
            <Button variant="danger" size="md" onClick={confirmDelete}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
              Delete User
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

UserManagement.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default UserManagement;
